import Hero from "./Hero";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Aboutus = () =>{

    const descripcion = `Lo que hace que la clínica comenzara a destacar no fue la infraestructura, 
    sino el trato. Cada paciente es recibido con una sonrisa, escuchado con atención
     y atendido con precisión. En Dental Azteca convive con colegas comprometidos, creando un equipo 
     que transmite seguridad y respeto. Los pacientes quedan satisfachos, no solo por los resultados, 
     sino por cómo se sienten tratados.`;


     const descripcion2 = ` Hoy, Dental Azteca es reconocida en su comunidad. Ha crecido en tamaño, tecnología y 
     equipo humano, pero mantiene intacta su esencia: profesionalismo, empatía y vocación. 
     Muchos pacientes afirman que decidieron atenderse allí por la confianza que les inspira el personal, 
     y eso, para Dental Azteca, es el mayor logro.`;

     const mision = `Brindar atención odontológica integral, ética y de excelencia, respaldada por más de 20 años de experiencia, compromiso y actualización constante. Nuestra misión es cuidar la salud bucal de nuestros pacientes con profesionalismo, calidez humana y tecnología de vanguardia, generando confianza y bienestar en cada sonrisa que atendemos.
    Esta misión refleja la trayectoria, el aprendizaje acumulado y el compromiso continuo de la clínica con la calidad y la atención centrada en el paciente.
    `;

     const vision = `Convertirnos en un referente de excelencia odontológica, reconocido por brindar
      atención integral, humana y profesional, respaldada por años de experiencia, actualización constante
       y un compromiso genuino con la salud y bienestar de nuestros pacientes. Aspiramos a transformar
        cada visita en una experiencia positiva, donde la confianza, la ética y la innovación se unan para
         crear sonrisas saludables y duraderas..`;

    return(
        <>
           <div className="">
                <Hero title={"Quiénes somos"} image={""} className=""/>                
            </div> 

            <div className=" ssm:px-10 ssm:pt-10 md:pt-10 md:pb-10 md:px-10 md:pr-10">
                <div class=" bg-neutral-primary-soft p-6 border border-default
                  md:rounded-base shadow-xs  ">
                    <img class="object-cover rounded-lg md:w-120 md:translate-x-40 ssm:w-100" src="assets/procon.jpg" alt=""/>
                    <div class=" md:p-4 ssm:w-60 md:w-200 my-4 text-justify ">
                        <h5 class="mb-2 text-2xl pt-5 font-bold tracking-tight text-heading">El inicio de un plan de vida.</h5>
                        <p class=" ssm:text-md">{descripcion}</p>
                        <p class="ssm:text-md text-justify">{descripcion2}</p>
                    </div>
                </div>
            </div>

            <div className="pt-5 pb-10 px-10 pr-10">
                <div class="grid mb-8 bg-neutral-primary-soft border border-default rounded-base shadow-xs md:mb-12 md:grid-cols-2">
                    <figure class="flex flex-col items-center justify-center p-8 text-center border-b border-default rounded-t-base md:rounded-t-none md:rounded-ss-base md:border-e">
                        <blockquote class="max-w-2xl mx-auto mb-4 text-body lg:mb-8">
                            <figcaption class="flex items-center justify-center">
                            <FontAwesomeIcon icon="fa-solid fa-bullseye" className='text-6xl text-cyan-800/60 font-extrabold'/>
                        </figcaption>  
                            <h3 class="text-lg font-semibold text-heading pt-10">MISION</h3>
                            <p class="my-4 text-justify">{mision}</p>
                        </blockquote>                          
                    </figure>
                    <figure class="flex flex-col items-center justify-center p-8 text-center border-b border-default md:rounded-se-base">
                        <figcaption class="flex items-center justify-center ">
                            <FontAwesomeIcon icon="fa-solid fa-eye" className='text-6xl text-cyan-800/60 font-extrabold'/>
                        </figcaption>   
                        <blockquote class="max-w-2xl mx-auto mb-4 text-body lg:mb-8">
                            <h3 class="text-lg font-semibold text-heading pt-10">VISION</h3>
                            <p class="my-4 text-justify">{vision}</p>
                        </blockquote>                         
                    </figure>
                </div>
            </div>
        </>
    );
}

export default Aboutus;