import {
  Building2,
  Headphones,
  Gavel,
  Users,
  Sparkles,
  SlidersHorizontal,
  ShieldCheck,
  BookOpen,
  Globe,
  Kanban,
  Building,
  BrainCircuit,
  MessageSquare,
  FileText,
  Palette,
  Lock,
} from 'lucide-react';
import type { IconName } from '../data/portfolioData';

interface IconGlyphProps {
  name: IconName;
  className?: string;
}

export function IconGlyph({ name, className = 'h-[18px] w-[18px]' }: IconGlyphProps) {
  switch (name) {
    case 'domain':
      return <Building2 className={className} aria-hidden="true" />;
    case 'support_agent':
      return <Headphones className={className} aria-hidden="true" />;
    case 'gavel':
      return <Gavel className={className} aria-hidden="true" />;
    case 'groups':
      return <Users className={className} aria-hidden="true" />;
    case 'auto_awesome':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'tune':
      return <SlidersHorizontal className={className} aria-hidden="true" />;
    case 'verified_user':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'menu_book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'public':
      return <Globe className={className} aria-hidden="true" />;
    case 'view_kanban':
      return <Kanban className={className} aria-hidden="true" />;
    case 'apartment':
      return <Building className={className} aria-hidden="true" />;
    case 'psychology':
      return <BrainCircuit className={className} aria-hidden="true" />;
    case 'forum':
      return <MessageSquare className={className} aria-hidden="true" />;
    case 'description':
      return <FileText className={className} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'lock':
      return <Lock className={className} aria-hidden="true" />;
  }
}
