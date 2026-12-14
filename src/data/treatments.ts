import { TreatmentTier } from '../types';

export const CLINIC_PHONE = '+263774420115';
export const CLINIC_PHONE_DISPLAY = '+263 774 420 115';
export const CLINIC_ADDRESS = '15 Norwich Avenue, Eastlea, Harare, Zimbabwe';
export const GOOGLE_MAPS_URL = 'https://maps.google.com/?q=15+Norwich+Ave+Eastlea+Harare+Zimbabwe';

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/263774420115?text=${encodeURIComponent(message)}`;
}

export const TREATMENT_TIERS: Record<string, TreatmentTier> = {
  cleaning: {
    id: 'cleaning',
    category: 'Preventative',
    title: 'Routine Cleaning & Check-up',
    shortDesc: 'Ultrasonic plaque scaling, air-flow polish, and complete oral hygiene exam.',
    badge: 'Gentle Routine Protocol',
    duration: '~30 to 45 mins',
    comfort: 'Ultra-Gentle / No Numbing',
    frequency: 'Every 6 Months',
    downtime: 'Immediate Normal Eating',
    ctaText: 'Schedule Cleaning on WhatsApp',
    whatsappMessage: 'Hi Eastlea Dental Clinic, I would like to book a Routine Cleaning & Check-up',
    icon: 'dentistry',
    items: [
      'Full mouth systematic dental & soft-tissue examination',
      'Ultrasonic gentle calculus & plaque scaling',
      'Air-flow high-gloss tooth stain removal and polishing',
      'Topical fluoride enamel mineralization & strengthener',
      'Personalized preventative oral hygiene recommendations'
    ]
  },
  cosmetic: {
    id: 'cosmetic',
    category: 'Aesthetics',
    title: 'Cosmetic Composite Buildup',
    shortDesc: 'Direct composite bonding, chip repair, and custom anatomical contouring.',
    badge: 'Single-Visit Smile Restoration',
    duration: '~45 to 75 mins',
    comfort: 'Gentle / Optional Numbing',
    frequency: 'As Desired (Aesthetic)',
    downtime: 'None (Avoid hard bites 24h)',
    ctaText: 'Inquire on WhatsApp',
    whatsappMessage: 'Hi Eastlea Dental Clinic, I would like to inquire about Cosmetic Composite Buildup',
    icon: 'auto_fix_high',
    items: [
      'Precision digital shade matching under true clinical lighting',
      'Conservative non-invasive tooth surface preparation',
      'Layered micro-hybrid nano-composite resin bonding',
      'Hand-sculpted anatomical incisal & edge contouring',
      'Multi-stage diamond bur polishing for a natural enamel shine'
    ]
  },
  restorative: {
    id: 'restorative',
    category: 'Restoration',
    title: 'Restorative Fillings & Tooth Repair',
    shortDesc: 'Gentle decay removal, bioclear composite filling, and bite alignment check.',
    badge: 'Biocompatible Tooth Preservation',
    duration: '~40 to 60 mins',
    comfort: 'Pain-Free Anesthesia',
    frequency: 'Targeted Decay Care',
    downtime: 'Immediate After Numbness',
    ctaText: 'Book Tooth Repair on WhatsApp',
    whatsappMessage: 'Hi Eastlea Dental Clinic, I need a Restorative Filling or Tooth Repair',
    icon: 'healing',
    items: [
      'Targeted local anesthesia with gentle pre-numbing gel',
      'Gentle caries/decay removal protecting healthy enamel',
      'Medical-grade antimicrobial cavity disinfection',
      'High-density tooth-colored resin restorative placement',
      'Bite & occlusion fine adjustment for seamless chewing'
    ]
  },
  emergency: {
    id: 'emergency',
    category: 'Priority Triage',
    title: 'Urgent Toothache & Emergency Care',
    shortDesc: 'Same-day chair availability, diagnostic nerve check, and immediate pain cessation.',
    badge: 'Priority Same-Day Triage',
    duration: '~30 to 60 mins',
    comfort: 'Immediate Pain Cessation',
    frequency: 'Same-Day / As Needed',
    downtime: 'Rest / Post-Triage Care',
    ctaText: 'Request Emergency Triage on WhatsApp',
    whatsappMessage: 'Hi Eastlea Dental Clinic, I have an Urgent Toothache or Dental Emergency',
    icon: 'emergency',
    urgent: true,
    items: [
      'Priority chairside emergency triage assessment',
      'Diagnostic evaluation of acute nerve or root origin',
      'Instant local anesthesia for direct pain relief',
      'Emergency palliative dressing or root extirpation',
      'Definitive care roadmap & antibiotic prescription if indicated'
    ]
  }
};
