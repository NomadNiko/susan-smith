export default function Services() {
    const services = [
        {
            name: 'Novel Writing',
            icon: '/assets/web-icon.png',
            description: 'Full-length fiction works exploring complex characters and narratives, from literary fiction to contemporary storytelling.',
            link: '',
        },
        {
            name: 'Content Strategy',
            icon: '/assets/mobile-icon.png',
            description: 'Developing compelling content strategies for brands, publications, and digital platforms with authentic voice.',
            link: '',
        },
        {
            name: 'Editorial Services',
            icon: '/assets/ui-icon.png',
            description: 'Professional editing, proofreading, and manuscript consultation to elevate your written work to publication quality.',
            link: '',
        },
        {
            name: 'Creative Workshops',
            icon: '/assets/graphics-icon.png',
            description: 'Interactive writing workshops and masterclasses for aspiring writers and established authors seeking growth.',
            link: '',
        }
    ];
    return (
        <div id="services" className="w-full px-[12%] py-10 scroll-mt-20">
            <h4 className="text-center mb-2 text-lg font-Ovo text-primaryViolet dark:text-primaryYellow">What I Offer</h4>
            <h2 className="text-center text-5xl font-Ovo">Writing Services</h2>
            <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">From crafting original narratives to refining existing manuscripts, I offer a range of professional writing and editorial services tailored to your unique voice and vision.</p>

            <div className="grid grid-cols-auto gap-6 my-10">
                {services.map((service) => (
                    <div key={service.name} className="border-2 border-primaryViolet/30 dark:border-primaryYellow/30 rounded-lg px-8 py-12 hover:shadow-black cursor-pointer hover:bg-lightYellow hover:-translate-y-1 duration-500 dark:hover:bg-darkViolet/20 dark:hover:shadow-white">
                        <img src={service.icon} alt="" className="w-10" />
                        <h3 className="text-lg my-4 text-gray-700 dark:text-white">{service.name}</h3>
                        <p className="text-sm text-gray-600 leading-5 dark:text-white/80">{service.description}</p>
                        <a href={service.link} className="flex items-center gap-2 text-sm mt-5">Read more <img src="/assets/right-arrow.png" alt="" className="w-4" /></a>
                    </div>
                ))}
            </div>
        </div>
    )
}