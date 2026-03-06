'use client';

import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

/**
 * Auth Modal Component
 * Airbnb-style modal for authentication flows
 * 
 * Following rulebook:
 * - Component-first architecture
 * - Reusable modal wrapper
 * - Accessible with DialogTitle for screen readers
 */
export function AuthModal({ isOpen, onClose, children, title }: AuthModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[568px] p-0 gap-0" showCloseButton={false}>
        <div className="relative border-b py-4">
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full h-8 w-8"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </Button>
          <DialogTitle className="text-center font-semibold">
            {title || 'Authentication'}
          </DialogTitle>
        </div>
        <div className="p-6">
          {children}
        </div>
      </DialogContent>
    </Dialog>
  );
}
