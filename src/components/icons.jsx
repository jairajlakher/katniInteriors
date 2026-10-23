import React from 'react';
import {
  ArrowRight,
  Menu,
  X,
  Star,
  Calculator,
  Home,
  Palette,
  ShieldCheck,
  Clock,
  Phone,
  MapPin,
} from 'lucide-react';

export const iconMap = {
  ArrowRight,
  Menu,
  X,
  Star,
  Calculator,
  Home,
  Palette,
  ShieldCheck,
  Clock,
  Phone,
  MapPin,
};

export const renderIcon = (name, props = {}) => {
  const IconComponent = iconMap[name] || Home;
  return <IconComponent {...props} />;
};
