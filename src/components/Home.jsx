import CardOpinion from "./CardOpinion";


const Home = () => {

    
    return(
        <>
            <section class="bg-neutral-primary  dark:bg-[url('src/assets/CloudHero.jpg')] bg-cover bg-center ssm:pt-15 md:pt-10">
                <div class="py-8 px-4 mx-auto max-w-7xl text-center lg:py-16 z-10 relative">
                    <div class="w-auto inline-flex items-center p-1 pe-2 mb-4 text-sm text-fg-brand-strong rounded-full bg-brand-softer border border-brand-subtle animate-pulse" role="alert">
                        <span class="bg-yellow-400/60 text-fg-brand-strong py-0.5 px-2 rounded-full">Nuevo</span>
                        <div class="ms-2 text-sm ssm:">
                            Felicidades! Envía un correo y obten descueto en tu primer presupuesto: <a  href="mailto:gilberto.aviles85@gmail.com" class="font-medium underline hover:no-underline">gilberto.aviles85@gmail.com</a> enviar.
                        </div>
                        <svg class="w-4 h-4 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7"/></svg>
                    </div>
                    <h4 class="mb-6 text-2xl font-bold tracking-tighter text-orange-500 md:text-2xl lg:text-3xl">BIENVNIDO AL MUNDO</h4>
                    <h1 class="mb-6 text-4xl font-bold tracking-tighter text-white md:text-5xl lg:text-7xl">
                        <span class="self-center text-7xl text-white font-extrabold  whitespace-nowrap">Cloud</span>
                        <span class="self-center text-7xl text-blue-500 font-extrabold  whitespace-nowrap"> Computing</span>
                        <span class="self-center text-7xl text-orange-600 font-extrabold  whitespace-nowrap"> ..</span>
                        <span class="self-center text-7xl text-white font-extrabold  whitespace-nowrap"> !!</span>
                    </h1>
                    <p class="mb-8 text-white font-extrabold rounded-full 
                    md:text-2xl"> +8 años de experiencia en integraciones, configuración y mantenimiento en el mundo de la nube</p>                    
                </div>
            </section>
        </>
    )
}

export default Home;