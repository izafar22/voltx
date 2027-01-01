"""Regression checks for extraction, stale candidates and paired rollback."""
import importlib.util
import hashlib
import io
import json
from pathlib import Path
import tarfile
import tempfile
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location("deploy", Path(__file__).with_name("deploy-staging.py"))
deploy = importlib.util.module_from_spec(spec)
spec.loader.exec_module(deploy)


def public_html_fixture(frontend, sha):
    component = frontend / "public-html"
    component.mkdir(parents=True)
    files = {"index.html": "synthetic rendered home", "app-shell.html": "synthetic empty shell",
             "asset-manifest.json": "{}"}
    files.update({route.lstrip("/") + "/index.html": "synthetic rendered page"
                  for route in deploy.PUBLIC_HTML_ROUTES if route != "/"})
    for name, content in files.items():
        target = component / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(content)
    manifest = dict(format=1, kind="public-html-candidate", sourceSha=sha, dirty=False,
                    routes=deploy.PUBLIC_HTML_ROUTES,
                    files={name: hashlib.sha256(content.encode()).hexdigest() for name, content in files.items()})
    (component / "public-html-manifest.json").write_text(json.dumps(manifest))
    return dict(format=1, directory="public-html", source_sha=sha)


class StagingDeployTests(unittest.TestCase):
    def test_archive_rejects_traversal_and_links(self):
        for name, kind in (("../outside", tarfile.REGTYPE), ("link", tarfile.SYMTYPE)):
            with self.subTest(name=name), tempfile.TemporaryDirectory() as directory:
                archive = io.BytesIO()
                with tarfile.open(fileobj=archive, mode="w:gz") as bundle:
                    entry = tarfile.TarInfo(name)
                    entry.type = kind
                    bundle.addfile(entry)
                archive.seek(0)
                with self.assertRaises(ValueError):
                    deploy.unpack(archive, directory)

    def test_failed_candidate_restores_both_components_and_retry_succeeds(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            live = root / "live"
            stable = root / "stable"
            stable.mkdir()
            live.symlink_to(stable)
            dropin = root / "service/override.conf"
            dropin.parent.mkdir()
            dropin.write_text("previous backend configuration")
            sha = "a" * 40
            baseline = dict(run_number=1, public_html_required=True)
            (root / "active.json").write_text(json.dumps(baseline))
            def fake_unpack(archive, release):
                for name in ("backend/server.py", "backend/staging_safety.py",
                             "requirements.lock", "frontend/index.html"):
                    target = release / name
                    target.parent.mkdir(parents=True, exist_ok=True)
                    target.write_text("test")
                (release / "frontend/asset-manifest.json").write_text('{"entrypoints":[]}')
                contract = public_html_fixture(release / "frontend", sha)
                (release / "release.json").write_text(json.dumps(dict(sha=sha, run_number=2, branch="repair-mvp", public_html=contract)))
            def fake_run(*args):
                if "--property=User" in args:
                    return "ubuntu"
                if "--property=WorkingDirectory" in args:
                    if dropin.read_text() == "previous backend configuration":
                        return str(stable / "backend")
                    return str(root / "releases" / f"{sha}-2" / "backend")
                return ""
            with patch.multiple(deploy, ROOT=root, LIVE=live, DROPIN=dropin, FRONTEND_RELEASES=root / "www"), \
                    patch.object(deploy, "unpack", side_effect=fake_unpack), \
                    patch.object(deploy, "run", side_effect=fake_run), \
                    patch.object(deploy.subprocess, "run"), \
                    patch.object(deploy, "healthy", side_effect=[None, RuntimeError("smoke failed"), None]) as health:
                with self.assertRaisesRegex(RuntimeError, "smoke failed"):
                    deploy.deploy(None, sha, 2)
                self.assertEqual(live.resolve(), stable.resolve())
                self.assertEqual(dropin.read_text(), "previous backend configuration")
                self.assertEqual(json.loads((root / "active.json").read_text()), baseline)
                self.assertEqual(health.call_count, 3)
                health.side_effect = None
                deploy.deploy(None, sha, 2)
                self.assertEqual(live.resolve(), (root / "www" / f"{sha}-2").resolve())
                active = json.loads((root / "active.json").read_text())
                self.assertEqual(active["sha"], sha)
                self.assertEqual(active["run_number"], 2)
                self.assertTrue(active["public_html_required"])

    def test_public_html_contract_negative_cases(self):
        for failure in ("wrong_sha", "dirty", "missing_shell", "tamper", "extra_file", "symlink", "missing_contract"):
            with self.subTest(failure=failure), tempfile.TemporaryDirectory() as directory:
                frontend = Path(directory)
                sha = "a" * 40
                metadata = dict(public_html=public_html_fixture(frontend, sha))
                component = frontend / "public-html"
                manifest_file = component / "public-html-manifest.json"
                manifest = json.loads(manifest_file.read_text())
                if failure == "wrong_sha":
                    manifest["sourceSha"] = "b" * 40
                elif failure == "dirty":
                    manifest["dirty"] = True
                elif failure == "missing_shell":
                    (component / "app-shell.html").unlink()
                elif failure == "tamper":
                    (component / "index.html").write_text("tampered")
                elif failure == "extra_file":
                    (component / "extra.html").write_text("unexpected")
                elif failure == "symlink":
                    (component / "link").symlink_to(component / "index.html")
                elif failure == "missing_contract":
                    metadata = {}
                manifest_file.write_text(json.dumps(manifest))
                with self.assertRaises(RuntimeError):
                    deploy.validate_public_html(frontend, metadata, sha, required=True)

    def test_existing_seven_route_component_remains_valid_for_rollback(self):
        with tempfile.TemporaryDirectory() as directory:
            frontend = Path(directory)
            sha = "a" * 40
            contract = public_html_fixture(frontend, sha)
            component = frontend / "public-html"
            file = component / "public-html-manifest.json"
            manifest = json.loads(file.read_text())
            for route in set(deploy.PUBLIC_HTML_ROUTES) - set(deploy.NEXON_PUBLIC_HTML_ROUTES):
                name = route.lstrip("/") + "/index.html"
                manifest["files"].pop(name)
                (component / name).unlink()
            manifest["routes"] = deploy.NEXON_PUBLIC_HTML_ROUTES
            file.write_text(json.dumps(manifest))
            self.assertTrue(deploy.validate_public_html(frontend, {"public_html": contract}, sha, required=True))
            manifest["routes"] = deploy.LEGACY_PUBLIC_HTML_ROUTES
            name = "nexon-ev-charger-repair/index.html"
            manifest["files"].pop(name)
            (component / name).unlink()
            file.write_text(json.dumps(manifest))
            self.assertTrue(deploy.validate_public_html(frontend, {"public_html": contract}, sha, required=True))
            manifest["routes"] = [*deploy.LEGACY_PUBLIC_HTML_ROUTES, "/admin"]
            file.write_text(json.dumps(manifest))
            with self.assertRaises(RuntimeError):
                deploy.validate_public_html(frontend, {"public_html": contract}, sha, required=True)

    def test_legacy_archive_only_allowed_before_contract_required(self):
        with tempfile.TemporaryDirectory() as directory:
            self.assertFalse(deploy.validate_public_html(Path(directory), {}, "a" * 40))
            with self.assertRaises(RuntimeError):
                deploy.validate_public_html(Path(directory), {}, "a" * 40, required=True)

    def test_missing_required_component_rejected_before_install_or_switch(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            stable = root / "stable"
            stable.mkdir()
            live = root / "live"
            live.symlink_to(stable)
            baseline = dict(run_number=1, public_html=dict(format=1, directory="public-html", source_sha="b" * 40))
            (root / "active.json").write_text(json.dumps(baseline))
            def fake_unpack(archive, release):
                for name in ("backend/server.py", "backend/staging_safety.py", "requirements.lock", "frontend/index.html"):
                    target = release / name
                    target.parent.mkdir(parents=True, exist_ok=True)
                    target.write_text("synthetic")
                (release / "frontend/asset-manifest.json").write_text('{"entrypoints":[]}')
                (release / "release.json").write_text(json.dumps(dict(sha="a" * 40, run_number=2, branch="repair-mvp")))
            with patch.multiple(deploy, ROOT=root, LIVE=live, FRONTEND_RELEASES=root / "www"), \
                    patch.object(deploy, "unpack", side_effect=fake_unpack), \
                    patch.object(deploy, "run", return_value="ubuntu"), \
                    patch.object(deploy, "healthy"), patch.object(deploy.subprocess, "run") as install, \
                    patch.object(deploy, "replace_link") as switch:
                with self.assertRaisesRegex(RuntimeError, "Missing required"):
                    deploy.deploy(None, "a" * 40, 2)
                install.assert_not_called()
                switch.assert_not_called()
                self.assertEqual(live.resolve(), stable.resolve())
                self.assertEqual(json.loads((root / "active.json").read_text()), baseline)

    def test_stale_candidate_never_switches(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            live = root / "live"
            live.symlink_to(root)
            (root / "active.json").write_text('{"run_number":10}')
            with patch.multiple(deploy, ROOT=root, LIVE=live, FRONTEND_RELEASES=root / "www"), \
                    patch.object(deploy, "run", return_value="ubuntu"), \
                    patch.object(deploy, "healthy"), patch.object(deploy, "unpack") as unpack:
                deploy.deploy(None, "a" * 40, 9)
                unpack.assert_not_called()

    def test_pruning_protects_active_and_previous_components(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            releases = root / "releases"
            paths = []
            for number in range(1, 10):
                path = releases / f'{"a" * 40}-{number}'
                path.mkdir(parents=True)
                paths.append(path)
            live = root / "live"
            live.symlink_to(paths[0] / "frontend")
            (paths[0] / "frontend").mkdir()
            (root / "active.json").write_text(json.dumps(dict(
                previous_frontend=str(paths[2] / "frontend"),
                previous_backend_working_directory=str(paths[3] / "backend"))))
            with patch.multiple(deploy, ROOT=root, LIVE=live, FRONTEND_RELEASES=root / "www"), \
                    patch.object(deploy, "run", return_value=str(paths[1] / "backend")):
                deploy.prune_releases()
                self.assertTrue(all(path.exists() for path in paths))
                (root / "active.json").write_text("{}")
                deploy.prune_releases()
                self.assertTrue(paths[0].exists())
                self.assertTrue(paths[1].exists())
                self.assertFalse(paths[2].exists())
                self.assertFalse(paths[3].exists())


if __name__ == "__main__":
    unittest.main()
