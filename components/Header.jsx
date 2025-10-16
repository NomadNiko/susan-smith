export default function Header() {
    return (
        <div className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4">
            <img src="/assets/susan-profile.jpg" alt="Susan Smith" className="rounded-full w-32 border-4 border-primaryYellow shadow-lg object-cover" />
            <h3 className="flex items-end gap-2 text-xl md:text-2xl mb-3 font-Ovo text-primaryViolet dark:text-primaryYellow">
                Hello, I&apos;m Susan Smith
                <img src="/assets/hand-icon.png" alt="" className="w-6 mb-1" />
            </h3>
            <h1 className="text-3xl sm:text-6xl lg:text-[66px] font-Ovo bg-gradient-to-r from-primaryViolet to-darkViolet dark:from-primaryYellow dark:to-darkYellow bg-clip-text text-transparent">Award-winning author & literary storyteller</h1>
            <p className="max-w-2xl mx-auto font-Ovo text-gray-700 dark:text-gray-300">Crafting compelling narratives that explore the human condition through contemporary fiction, creative non-fiction, and literary essays. Published in The New Yorker, Harper&apos;s Magazine, and The Atlantic.</p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
                <a href="#contact"
                    className="px-10 py-2.5 border rounded-full bg-gradient-to-r from-primaryViolet to-darkViolet hover:from-darkViolet hover:to-deepViolet text-white flex items-center gap-2 dark:border-transparent transition-all duration-300 shadow-lg">
                    Get In Touch <img src="/assets/right-arrow-white.png" alt="" className="w-4" />
                </a>

                <a href="/susan-smith-writing-portfolio.pdf" download
                    className="px-10 py-2.5 rounded-full border-2 border-primaryYellow hover:bg-lightYellow dark:hover:bg-darkViolet flex items-center gap-2 bg-white dark:bg-transparent dark:text-white transition-all duration-300">
                    Writing Portfolio <img src="/assets/download-icon.png" alt="" className="w-4 dark:invert" />
                </a>
            </div>
        </div>
    )
}