export default function About() {
    const tools = [
        { name: 'Microsoft Word', icon: '/assets/vscode.png', },
        { name: 'Scrivener', icon: '/assets/firebase.png', },
        { name: 'Grammarly', icon: '/assets/mongodb.png', },
        { name: 'Google Docs', icon: '/assets/figma.png', },
        { name: 'Notion', icon: '/assets/git.png', },
    ];

    const data = [
        {
            name: 'Publications',
            icon1: '/assets/code-icon.png',
            icon2: '/assets/code-icon-dark.png',
            description: '3 Novels, 15+ Short Stories, 50+ Articles',
        },
        {
            name: 'Education',
            icon1: '/assets/edu-icon.png',
            icon2: '/assets/edu-icon-dark.png',
            description: 'MFA Creative Writing, Columbia University',
        },
        {
            name: 'Awards',
            icon1: '/assets/project-icon.png',
            icon2: '/assets/project-icon-dark.png',
            description: 'O. Henry Prize, Pushcart Prize Nominee',
        },
    ];
    return (
        <div id="about" className="w-full px-[12%] py-10 scroll-mt-20">
            <h4 className="text-center mb-2 text-lg font-Ovo">Introduction</h4>
            <h2 className="text-center text-5xl font-Ovo">About me</h2>

            <div className="flex w-full flex-col lg:flex-row items-center gap-20 my-20">
                <div className="max-w-max mx-auto relative">
                    <img src='/assets/susan-profile.jpg' alt="Susan Smith" className="w-64 sm:w-80 rounded-3xl max-w-none object-cover" />

                    <div className="bg-white w-1/2 aspect-square absolute right-0 bottom-0 rounded-full translate-x-1/4 translate-y-1/3 shadow-[0_4px_55px_rgba(149,0,162,0.15)] flex items-center justify-center">
                        <img src="/assets/circular-text.png" alt="" className="w-full animate-spin_slow" />
                        <img src="/assets/dev-icon.png" alt="" className="w-1/4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                </div>
                <div className="flex-1">
                    <p className="mb-10 max-w-2xl font-Ovo">With over 15 years of experience in creative writing, I specialize in weaving narratives that resonate with the human experience. My work spans literary fiction, memoir, and cultural criticism, exploring themes of identity, memory, and belonging. I believe in the transformative power of storytelling to connect hearts and minds across diverse audiences.</p>

                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
                        {data.map((data) => (
                            <li key={data.name} className="border-2 border-primaryYellow dark:border-primaryViolet rounded-xl p-6 cursor-pointer hover:bg-lightYellow hover:-translate-y-1 duration-500 hover:shadow-black dark:hover:shadow-white/80 dark:hover:bg-darkViolet/30">
                                <img src={data.icon1} alt="" className="w-7 mt-3 dark:hidden" />
                                <img src={data.icon2} alt="" className="w-7 mt-3 hidden dark:block" />
                                <h3 className="my-4 font-semibold text-gray-700 dark:text-white">{data.name}</h3>
                                <p className="text-gray-600 text-sm dark:text-white/80">{data.description}</p>
                            </li>
                        ))}
                    </ul>
                    <h4 className="my-6 text-gray-700 font-Ovo dark:text-white/80">Writing Tools</h4>

                    <ul className="flex items-center gap-3 sm:gap-5">
                        {tools.map((tool) => (
                            <li key={tool.name} className="flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-300 dark:border-white/30 rounded-lg cursor-pointer hover:-translate-y-1 duration-500">
                                <img src={tool.icon} alt={tool.name} className="w-5 sm:w-7" />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}