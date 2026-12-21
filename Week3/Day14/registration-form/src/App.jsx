import { useState } from "react";

const emptyForm = { name: "", email: "", password: "", confirmPassword: "", terms: false };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your full name.";
  else if (form.name.trim().length < 2) errors.name = "Name must be at least 2 characters.";
  if (!form.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = "Enter a valid email address.";
  if (!form.password) errors.password = "Please create a password.";
  else if (form.password.length < 8) errors.password = "Use at least 8 characters.";
  else if (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) errors.password = "Include at least one letter and one number.";
  if (!form.confirmPassword) errors.confirmPassword = "Please confirm your password.";
  else if (form.confirmPassword !== form.password) errors.confirmPassword = "Passwords do not match.";
  if (!form.terms) errors.terms = "Please agree to the terms to continue.";
  return errors;
}

function Field({ id, label, hint, error, ...inputProps }) {
  return <div className={`field${error ? " field-error" : ""}`}>
    <label htmlFor={id}>{label}</label>
    <input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined} {...inputProps}/>
    {hint && !error && <span className="hint" id={`${id}-hint`}>{hint}</span>}
    {error && <span className="error" id={`${id}-error`} role="alert">{error}</span>}
  </div>;
}

export default function App() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value, checked, type } = event.target;
    const next = { ...form, [name]: type === "checkbox" ? checked : value };
    setForm(next);
    if (errors[name]) setErrors({ ...errors, [name]: validate(next)[name] });
  }

  function handleBlur(event) {
    const { name } = event.target;
    setErrors((current) => ({ ...current, [name]: validate(form)[name] }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }
    setSubmitted(true);
  }

  return <main className="page-shell">
    <section className={`form-card${submitted ? " success-card" : ""}`} aria-labelledby="page-title" aria-live={submitted ? "polite" : undefined}>
      <div className="brand"><span className="brand-mark">N</span><span>northstar</span></div>
      {submitted ? <>
        <div className="success-icon" aria-hidden="true">✓</div>
        <p className="eyebrow">ACCOUNT CREATED</p>
        <h1 id="page-title">You’re all set, {form.name.trim().split(" ")[0]}.</h1>
        <p className="intro">Your registration details have been validated and saved for this demo.</p>
        <button className="primary-button" onClick={() => { setSubmitted(false); setForm(emptyForm); setErrors({}); }}>Create another account <span aria-hidden="true">→</span></button>
      </> : <>
        <div className="form-heading">
          <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
          <h1 id="page-title">Create your<br/>account<span>.</span></h1>
          <p className="intro">Join a community building thoughtful things for a better tomorrow.</p>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <div className="fields">
            <Field id="name" name="name" label="Full name" placeholder="e.g. Alex Morgan" autoComplete="name" value={form.name} onChange={handleChange} onBlur={handleBlur} error={errors.name}/>
            <Field id="email" name="email" label="Email address" type="email" placeholder="you@example.com" autoComplete="email" value={form.email} onChange={handleChange} onBlur={handleBlur} error={errors.email}/>
            <Field id="password" name="password" label="Password" type="password" placeholder="Create a strong password" autoComplete="new-password" hint="At least 8 characters, with a letter and a number." value={form.password} onChange={handleChange} onBlur={handleBlur} error={errors.password}/>
            <Field id="confirmPassword" name="confirmPassword" label="Confirm password" type="password" placeholder="Enter your password again" autoComplete="new-password" value={form.confirmPassword} onChange={handleChange} onBlur={handleBlur} error={errors.confirmPassword}/>
          </div>
          <div className="terms-wrap">
            <label className="checkbox-label" htmlFor="terms">
              <input id="terms" name="terms" type="checkbox" checked={form.terms} onChange={handleChange} onBlur={handleBlur} aria-invalid={Boolean(errors.terms)} aria-describedby={errors.terms ? "terms-error" : undefined}/>
              <span>I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.</span>
            </label>
            {errors.terms && <span className="error terms-error" id="terms-error" role="alert">{errors.terms}</span>}
          </div>
          <button className="primary-button" type="submit">Create account <span aria-hidden="true">→</span></button>
        </form>
        <p className="signin">Already have an account? <a href="#sign-in">Sign in</a></p>
      </>}
    </section>
    <footer>DAY 14 <span>·</span> CONTROLLED FORMS &amp; VALIDATION</footer>
  </main>;
}
