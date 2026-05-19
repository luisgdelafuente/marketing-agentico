import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Wordmark } from './Wordmark';
import { Container } from './Container';
import { brand } from '../../brand';
import { MenuIcon, XIcon } from 'lucide-react';
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-bg/85 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link
            to="/"
            className="focus-ring rounded-sm"
            aria-label={brand.site.title}>
            
            <Wordmark size="md" />
          </Link>

          <nav aria-label="Navegación principal" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {brand.nav.items.map((item) =>
              <li key={item.href}>
                  <NavLink
                  to={item.href}
                  end={item.href === '/'}
                  className={({ isActive }) =>
                  `focus-ring rounded-sm text-sm transition-colors ${isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'}`
                  }>
                  
                    {item.label}
                  </NavLink>
                </li>
              )}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="focus-ring inline-flex md:hidden items-center justify-center rounded-md p-2 text-text-secondary hover:text-text-primary"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}>
            
            {open ?
            <XIcon className="h-5 w-5" /> :

            <MenuIcon className="h-5 w-5" />
            }
          </button>
        </div>

        {open &&
        <nav
          id="mobile-nav"
          aria-label="Navegación móvil"
          className="md:hidden border-t border-border pb-4 pt-3">
          
            <ul className="flex flex-col gap-1">
              {brand.nav.items.map((item) =>
            <li key={item.href}>
                  <NavLink
                to={item.href}
                end={item.href === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                `focus-ring block rounded-md px-3 py-2 text-sm transition-colors ${isActive ? 'bg-surface1 text-text-primary' : 'text-text-secondary hover:bg-surface1 hover:text-text-primary'}`
                }>
                
                    {item.label}
                  </NavLink>
                </li>
            )}
            </ul>
          </nav>
        }
      </Container>
    </header>);

}