"""Public routing/discovery and targeted editorial links; no CMS writes."""
from services.studio_cms import is_spa_route, render_sitemap, render_post, nexon_service_link, LLMS_SITE_PAGES


def test_nexon_route_is_public_and_discoverable():
    assert is_spa_route('/nexon-ev-charger-repair')
    assert is_spa_route('/nexon-ev-charger-repair/')
    sitemap = render_sitemap(None)
    assert sitemap.count('<loc>https://evchargerrepair.in/nexon-ev-charger-repair</loc>') == 1
    assert any(row[0] == '/nexon-ev-charger-repair' for row in LLMS_SITE_PAGES)


def test_only_relevant_articles_gain_service_link_without_rewriting_content():
    for slug in ['3-3-kw-ev-charger-vs-7-2-kw', 'ev-charger-types-india', 'ev-charger-repair-noida-greater-noida']:
        post = {'slug': slug, 'title': 'Synthetic charger guide', 'contentHtml': '<p>Original editorial content</p>'}
        html = render_post(post)
        assert '<p>Original editorial content</p>' in html
        assert 'href="/nexon-ev-charger-repair"' in html
    assert nexon_service_link({'slug': 'xuv-700-ev-price'}) == ''
