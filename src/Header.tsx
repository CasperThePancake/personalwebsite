import { type PageId } from "./navigation"
import { headerColors } from "./assets/colors"

interface Props {
    activePage: PageId
    navigateTo: (page: string) => void
}

export const Header = ({activePage, navigateTo}: Props) => {
    return (
        <div
            className="w-full flex flex-row items-center justify-center gap-4 border-b-2"
            style={{ backgroundColor: headerColors.header, borderColor: headerColors.headerBorder }}
        >
        <a
            href="/"
            onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
            }}
                className={activePage === 'home' ? 'font-bold' : 'hover:font-medium'}
                style={{opacity: 1, textDecoration: 'none'}}
        >
            Home
        </a>

            <a
                href="/contact"
                onClick={(e) => {
                    e.preventDefault();
                    navigateTo('contact');
                }}
                className={activePage === 'contact' ? 'font-bold' : 'hover:font-medium'}
                style={{opacity: 1, textDecoration: 'none'}}
            >
                Contact
            </a>
    </div>)
}