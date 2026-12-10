import { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import Input from '../../components/common/Input.jsx';
import Textarea from '../../components/common/Textarea.jsx';
import Button from '../../components/common/Button.jsx';
import { toast } from 'sonner';

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success('Message sent — our team will get back to you within 24 hours.');
      e.target.reset();
    }, 700);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold text-ink">Contact Us</h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-600">
          Questions about partnering your hospital, becoming a donor, or reporting an issue? We're here to help.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <ContactRow icon={Phone} label="Phone" value="+91 1800-000-000" />
          <ContactRow icon={Mail} label="Email" value="help@mediSyncCare.example" />
          <ContactRow icon={MapPin} label="Head Office" value="Mumbai, Maharashtra, India" />
          <div className="rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
            In a medical emergency, always call your local emergency number first. This platform assists
            coordination — it does not replace emergency services.
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-card lg:col-span-3">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input label="Full Name" placeholder="Jane Doe" required />
            <Input label="Email" type="email" placeholder="jane@example.com" required />
          </div>
          <Input label="Subject" placeholder="How can we help?" required />
          <Textarea label="Message" placeholder="Tell us more…" required />
          <Button type="submit" isLoading={submitting} className="w-full sm:w-auto">Send Message</Button>
        </form>
      </div>
    </div>
  );
}

function ContactRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><Icon className="h-4.5 w-4.5" /></span>
      <div>
        <p className="text-xs text-slate-400">{label}</p>
        <p className="text-sm font-semibold text-ink">{value}</p>
      </div>
    </div>
  );
}
