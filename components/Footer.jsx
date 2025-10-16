export default function Footer() {
    return (
        <div className="mt-20">
            <div className="text-center">
                <img src="/assets/logo.png" alt="" className="w-36 mx-auto mb-2 dark:hidden" />
                <img src="/assets/logo_dark.png" alt="" className="w-36 mx-auto mb-2 hidden dark:block" />


                <div className="w-max flex items-center gap-2 mx-auto">
                    <img src="/assets/mail_icon.png" alt="" className="w-5 dark:hidden" />
                    <img src="/assets/mail_icon_dark.png" alt="" className="w-5 hidden dark:block" />

                    <a href="mailto:susan@susansmithwrites.com">susan@susansmithwrites.com</a>
                </div>
            </div>
            <div className="text-center sm:flex items-center justify-between border-t border-primaryViolet/30 dark:border-primaryYellow/30 mx-[10%] mt-12 py-3">
                <p>© {new Date().getFullYear()} Susan Smith. All rights reserved.</p>
                <ul className="flex items-center gap-10 justify-center mt-4 sm:mt-0">
                    <li><a target='_blank' href="https://twitter.com/susansmithwrites" className="hover:text-primaryViolet dark:hover:text-primaryYellow transition">Twitter</a></li>
                    <li><a target='_blank' href="https://instagram.com/susansmithauthor" className="hover:text-primaryViolet dark:hover:text-primaryYellow transition">Instagram</a></li>
                    <li><a target='_blank' href="https://linkedin.com/in/susansmithwriter" className="hover:text-primaryViolet dark:hover:text-primaryYellow transition">LinkedIn</a></li>
                </ul>
            </div>
        </div>
    )
}