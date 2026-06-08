import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
} from '@/components/ui/command';
import { DialogTitle } from '@/components/ui/dialog';
import {
  Sparkles,
  Home,
  Boxes,
  CreditCard,
  User as UserIcon,
  LogIn,
  LogOut,
  Command as CommandIcon,
  Cuboid,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { loadCollection } from '@/utils/modelUtils';
import type { Model } from '@/components/ModelGallery';

/**
 * Global command palette (Cmd/Ctrl+K).
 *
 * A single, self-contained power-user surface that lets people jump anywhere
 * in the app, run common actions, and re-open one of their saved characters
 * without hunting through the page. Mounted once at the app root so it is
 * reachable from every route. Also renders a small floating trigger so the
 * shortcut is discoverable for people who never think to press Cmd+K.
 */
const CommandPalette: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [recent, setRecent] = useState<Model[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, signOut } = useAuth();

  // Toggle on Cmd/Ctrl+K from anywhere.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  // Refresh the saved-character list every time the palette opens so it always
  // reflects the newest creations without needing a page reload.
  useEffect(() => {
    if (open) {
      setRecent(loadCollection().slice(0, 6));
    }
  }, [open]);

  // Run an action and always close the palette afterwards.
  const run = useCallback((action: () => void) => {
    setOpen(false);
    action();
  }, []);

  // Navigate home (if needed) and smooth-scroll to a section by id. The tiny
  // timeout gives the router a tick to mount the target page before we scroll.
  const goToSection = useCallback(
    (id: string) => {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    },
    [navigate],
  );

  const openCharacter = useCallback(
    (model: Model) => {
      goToSection('collection');
      toast({
        title: model.name,
        description: 'Jumped to your collection.',
      });
    },
    [goToSection, toast],
  );

  return (
    <>
      {/* Floating trigger — keeps the shortcut discoverable. */}
      <button
        type="button"
        aria-label="Open command palette"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-white/10 bg-primary/90 px-4 py-2 text-sm font-medium text-white shadow-lg backdrop-blur-sm transition-transform hover:scale-105 hover:bg-primary clickable"
      >
        <CommandIcon className="h-4 w-4" />
        <span className="hidden sm:inline">Quick actions</span>
        <kbd className="ml-1 rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-semibold tracking-widest">
          ⌘K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <CommandInput placeholder="Search actions, pages, and your characters..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>

          <CommandGroup heading="Actions">
            <CommandItem
              onSelect={() => run(() => goToSection('prompt-input'))}
            >
              <Sparkles className="mr-2 h-4 w-4" />
              Create a new character
              <CommandShortcut>New</CommandShortcut>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Navigate">
            <CommandItem onSelect={() => run(() => navigate('/'))}>
              <Home className="mr-2 h-4 w-4" />
              Home
            </CommandItem>
            <CommandItem onSelect={() => run(() => goToSection('collection'))}>
              <Boxes className="mr-2 h-4 w-4" />
              Your Collection
            </CommandItem>
            <CommandItem onSelect={() => run(() => goToSection('pricing'))}>
              <CreditCard className="mr-2 h-4 w-4" />
              Pricing
            </CommandItem>
            {user && (
              <CommandItem onSelect={() => run(() => navigate('/account'))}>
                <UserIcon className="mr-2 h-4 w-4" />
                My Account
              </CommandItem>
            )}
          </CommandGroup>

          {recent.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="Recent Characters">
                {recent.map((model) => (
                  <CommandItem
                    key={model.id}
                    value={`character ${model.name}`}
                    onSelect={() => run(() => openCharacter(model))}
                  >
                    <Cuboid className="mr-2 h-4 w-4" />
                    {model.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}

          <CommandSeparator />

          <CommandGroup heading="Account">
            {user ? (
              <CommandItem onSelect={() => run(() => signOut())}>
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </CommandItem>
            ) : (
              <CommandItem onSelect={() => run(() => navigate('/auth'))}>
                <LogIn className="mr-2 h-4 w-4" />
                Sign in
              </CommandItem>
            )}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
};

export default CommandPalette;
