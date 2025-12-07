import Link from "next/link";
import { NAV_DATA } from "@/data/nav-data";
import classes from './NavBar.module.css';
import NavLink from "./NavLink";

function NavBar() {
    return (<header className={classes['head']}>
        <h1>
            <Link className={classes['jo']} href='/'>JO Blog</Link>
        </h1>

    <nav>
        <ul className={classes['links']}>
            {NAV_DATA.map((link, i) => {
            const {href, text} = link;
            return (<NavLink href={href} text={text} key={i}/>)
        })}
        </ul>
    </nav>
    </header>)
}
export default NavBar;