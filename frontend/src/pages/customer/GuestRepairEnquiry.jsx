import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../lib/api';
import { rememberRepairDestination } from '../../lib/repairDestination';
import { Logo } from '../../components/Logo';
import { ThemeToggle } from '../../components/ThemeToggle';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import RepairNew from './RepairNew';

const STORAGE = 'rushx.guest-enquiry-claim';
function readClaim() {
  try {
    const value = JSON.parse(sessionStorage.getItem(STORAGE));
    if (value?.id && value?.token && Date.parse(value.expires) > Date.now()) return value;
    sessionStorage.removeItem(STORAGE);
  } catch { /* Optional account linking must not block guest intake. */ }
  return null;
}

export default function RepairEntry() {
  const { user, loading } = useAuth();
  const [pending, setPending] = useState(readClaim);
  if (pending) return <GuestRepairEnquiry user={user} pending={pending} onPending={setPending} />;
  // Intake remains available during session lookup or a session-check outage.
  if (user && !loading) return <RepairNew />;
  return <GuestRepairEnquiry user={user} onPending={setPending} />;
}

export function GuestRepairEnquiry({ user, pending, onPending }) {
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: '', phone: '', city: '', vehicle: '', brand_model: '', problem_description: '', contact_permission: false, website: '' });
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [storageWarning, setStorageWarning] = useState(false);
  const lock = useRef(false);
  const retry = useRef(null);
  const confirmation = result || pending;
  useEffect(() => {
    const title = document.title;
    document.title = 'Request an EV charger repair | RushX';
    return () => { document.title = title; };
  }, []);
  const change = (event) => {
    const { name, value, checked, type } = event.target;
    setValues((old) => ({ ...old, [name]: type === 'checkbox' ? checked : value }));
  };
  const submit = async (event) => {
    event.preventDefault();
    if (lock.current) return;
    lock.current = true; setBusy(true); setError('');
    // A failed network response may already have committed. Freeze retries until
    // the server gives a definitive rejection, even if the form is edited.
    if (!retry.current) retry.current = { ...values, submission_key: crypto.randomUUID() };
    try {
      const { data } = await api.post('/guest-repairs', retry.current);
      const receipt = { id: data.id, number: data.repair_request_number, token: data.claim_token, expires: data.claim_expires_at };
      setResult(receipt);
      try { sessionStorage.setItem(STORAGE, JSON.stringify(receipt)); }
      catch { setStorageWarning(true); }
    } catch (failure) {
      if (failure.response && failure.response.status < 500) retry.current = null;
      const detail = failure.response?.data?.detail;
      setError(typeof detail === 'string' ? detail : failure.response?.status === 422
        ? 'Please check your mobile number and required enquiry details.'
        : 'We could not confirm submission. Retry to check the same enquiry safely.');
    } finally { lock.current = false; setBusy(false); }
  };
  const linkAccount = async () => {
    if (!user) { rememberRepairDestination('/repairs/new'); navigate('/login'); return; }
    if (lock.current) return;
    lock.current = true; setBusy(true); setError('');
    try {
      await api.post('/guest-repairs/claim', { id: confirmation.id, token: confirmation.token });
      try { sessionStorage.removeItem(STORAGE); } catch { /* Clear in-memory state too. */ }
      onPending?.(null);
      navigate(`/repairs/${confirmation.id}`);
    } catch (failure) {
      setError(failure.response?.data?.detail || 'Could not link your enquiry. Please retry.');
    } finally { lock.current = false; setBusy(false); }
  };
  const field = (name, label, options = {}) => <div className="space-y-2">
    <Label htmlFor={`guest-${name}`}>{label}</Label>
    <Input id={`guest-${name}`} name={name} value={values[name]} onChange={change} {...options} />
  </div>;
  const select = (name, label, choices) => <div className="space-y-2">
    <Label htmlFor={`guest-${name}`}>{label}</Label>
    <select id={`guest-${name}`} name={name} required value={values[name]} onChange={change}
      className="flex min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <option value="">Please select</option>
      {choices.map((choice) => <option key={choice}>{choice}</option>)}
    </select>
  </div>;
  return <div className="min-h-screen bg-background text-foreground">
    <header className="border-b border-border p-4 flex items-center justify-between">
      <Link to="/" aria-label="RushX home"><Logo /></Link><ThemeToggle />
    </header>
    <main className="mx-auto max-w-2xl p-4 sm:p-6 space-y-6">
      {confirmation ? <>
        <h1 className="font-display text-3xl font-semibold">Repair enquiry received</h1>
        <p role="status">Your enquiry is waiting for team review. No account is required for RushX to contact you.</p>
        {confirmation.number && <p>Reference: <strong>{confirmation.number}</strong></p>}
        <p>Do not send your charger yet. We will confirm the assessment and pickup arrangements. We explain the findings and quotation and seek your approval before paid repair work.</p>
        <section className="rounded-xl border border-border p-5 space-y-4" aria-labelledby="guest-account-title">
          <h2 id="guest-account-title" className="text-xl font-semibold">Optional: follow progress in your account</h2>
          <p>Sign in and verify the same mobile number you supplied, then link this enquiry. This browser can link it for 24 hours. Automated WhatsApp updates are not enabled by this submission.</p>
          {storageWarning && <p role="status">Account linking could not be saved in this browser. Keep your reference and contact RushX if you need help.</p>}
          <Button disabled={busy || storageWarning} onClick={linkAccount}>{busy ? 'Please wait…' : user ? 'Link enquiry to my account' : 'Sign in for updates'}</Button>
          {user && <p><Link className="underline" to="/app/profile">Verify or link your mobile number</Link>, then <Link className="underline" to="/repairs/new">return here</Link>.</p>}
        </section>
        <p><Link className="underline" to="/">Return home</Link> · <Link className="underline" to="/about">Contact RushX</Link></p>
      </> : <>
        <h1 className="font-display text-3xl font-semibold">Request a repair</h1>
        <p>Tell us about your EV charger. No sign-in needed. RushX will contact you to discuss assessment; repair is subject to technical feasibility.</p>
        <p>Already have an account? <Link className="underline" to="/login" onClick={() => rememberRepairDestination('/repairs/new')}>Sign in</Link> to use your saved details.</p>
        <form onSubmit={submit} className="space-y-5" aria-label="Guest repair enquiry">
          <p className="text-sm text-muted-foreground">All fields are required except charger brand/model.</p>
          <fieldset disabled={busy} className="space-y-5">
            <legend className="sr-only">Enquiry details</legend>
            {field('name', 'Your name', { required: true, minLength: 2, maxLength: 100, autoComplete: 'name' })}
            {field('phone', 'Mobile number', { required: true, type: 'tel', inputMode: 'tel', minLength: 10, maxLength: 16, autoComplete: 'tel', placeholder: '10-digit Indian mobile number' })}
            {select('city', 'Pickup / service city', ['Delhi', 'Noida', 'Greater Noida', 'Faridabad', 'Gurugram', 'Ghaziabad'])}
            {select('vehicle', 'Vehicle category', ['Electric scooter', 'E-rickshaw', 'Electric car', 'Other EV'])}
            {field('brand_model', 'Charger brand / model (optional)', { maxLength: 150 })}
            <div className="space-y-2"><Label htmlFor="guest-problem_description">What is wrong with the charger?</Label>
              <Textarea id="guest-problem_description" name="problem_description" value={values.problem_description} onChange={change} required minLength={10} maxLength={2000} /></div>
            <div hidden aria-hidden="true"><label htmlFor="guest-website">Website</label><input id="guest-website" name="website" value={values.website} onChange={change} tabIndex={-1} autoComplete="off" /></div>
            <label className="flex items-start gap-3"><input type="checkbox" name="contact_permission" checked={values.contact_permission} onChange={change} required className="mt-1" />
              <span>I agree that RushX may contact me about this enquiry. <Link className="underline" to="/privacy-policy">Privacy policy</Link>.</span></label>
            <Button type="submit" disabled={busy}>{busy ? 'Submitting…' : 'Submit repair enquiry'}</Button>
          </fieldset>
        </form>
      </>}
      {error && <p role="alert" className="text-destructive">{error}</p>}
    </main>
  </div>;
}
