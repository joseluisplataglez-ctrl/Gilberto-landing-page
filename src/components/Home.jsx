import CardOpinion from "./CardOpinion";


const Home = () => {

    
    return(
        <>
            <section class="bg-neutral-primary  dark:bg-[url('assets/tools.svg')] bg-center ssm:pt-15 md:pt-10">
                <div class="py-8 px-4 mx-auto max-w-7xl text-center lg:py-16 z-10 relative">
                    <div class="w-auto inline-flex items-center p-1 pe-2 mb-4 text-sm text-fg-brand-strong rounded-full bg-brand-softer border border-brand-subtle animate-pulse" role="alert">
                        <span class="bg-yellow-400/60 text-fg-brand-strong py-0.5 px-2 rounded-full">Nuevo</span>
                        <div class="ms-2 text-sm ssm:">
                            Felicidades! Envía un correo y obten descuedo en tu primer cita a: <a  href="mailto:dentalAzteca@gmail.com" class="font-medium underline hover:no-underline">dentalAzteca@gmail.com</a> enviar.
                        </div>
                        <svg class="w-4 h-4 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7"/></svg>
                    </div>
                    <h1 class="mb-6 text-4xl font-bold tracking-tighter text-white md:text-5xl lg:text-6xl">Cerrajeria Orlando</h1>
                    <p class="mb-8 text-white font-extrabold rounded-full 
                    md:text-2xl"> +20 años de experiencia en el servicio del cuidado dental</p>
                    <div class="relative grid md:grid-cols-3 ssm:grid-cols-1 pt-0 ssm:px-15 ssm:gap-5">
                        <CardOpinion nombre={"José Luis"} opinion={"El servicio es profesional e integro, las sesiones fluyen tranquilamente y el doctor es cuidadoso en cada etapa de su proceso. Excelente Servicio!!!"}/>
                        <CardOpinion nombre={"Arturo"} opinion={"Muy profesional, excelente odontólogo"}/>
                        <CardOpinion nombre={"Carmen"} opinion={"Seguridad y confianza en todo momento"}/>
                    </div>
                </div>
                <div class="bg-linear-to-r from-blue-50 to-transparent dark:from-blue-900 md:w-full md:h-148 ssm:w-full ssm:h-256 absolute top-0 left-0 z-0"></div>
            </section>
        </>
    )
}

export default Home;