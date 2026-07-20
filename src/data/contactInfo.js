import { Github, Linkedin, Mail, MapPin } from 'lucide-react'

export const contactInfo = {
  name: 'Ankit Jindal',
  role: 'Shopify Developer',
  email: 'ankitjijindal030@gmail.com',
  phone: '+91 6268181384',
  location: 'India',
  resumeUrl: '/assets/resume.pdf',
  socials: [
    { label: 'GitHub', href: 'https://github.com/ankit-jindal-08', icon: Github },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ankit-jindal-65b957232/', icon: Linkedin },
    { label: 'Email', href: 'mailto:ankitjijindal030@gmail.com', icon: Mail },
    { label: 'Location', href: null, icon: MapPin, text: 'India' },
  ],
}
