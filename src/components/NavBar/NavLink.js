'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import classes from './NavLink.module.css';

export default function NavLink({href, text}) {
    const pathname = usePathname()

    let isActive = 
    pathname === '/' 
    ? pathname === href
    : pathname.startsWith(href) && href !== '/';

    return (
        <li className={classes['link']}>
            <Link className={isActive ? classes['active'] : undefined} href={href}>{text}</Link>
        </li>
    )
}