import { Code2, Database, Globe2, Mail, Linkedin, Github, Phone, Copy, Check, ArrowUpRight, ArrowRight, Download } from 'lucide-react'
export const icons = { code: Code2, database: Database, globe: Globe2, mail: Mail, linkedin: Linkedin, github: Github, phone: Phone, copy: Copy, check: Check, up: ArrowUpRight, right: ArrowRight, download: Download }
export default function Icon({ name, size = 20, ...p }) { const C = icons[name]; return C ? <C size={size} aria-hidden="true" {...p} /> : null }
