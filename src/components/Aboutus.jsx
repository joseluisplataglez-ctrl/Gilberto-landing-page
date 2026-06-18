import Hero from "./Hero";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Aboutus = () =>{

    const descripcion = `Ingeniero con mas de 15 años de
                        experiencia en Tecnologías de la
                        Información.`;


     const descripcion2 = `Proporcionar un entorno tecnológico estandarizado, escalable y seguro como un servicio bajo demanda.
      Eliminando la necesidad de diseñar la infraestructura desde cero, entregando plantillas y arquitecturas de 
      referencia preconfiguradas que se adaptan a las necesidades del negocio de forma inmediata.
                                `;

     const mision = `Integrarme y colaborar en el área de
                tecnologías de una empresa la cual
                pueda desarrollar mis competencias a
                nivel profesional respondiendo
                eficientemente a su crecimiento en los
                aspectos donde pueda apoyar y/o
                mejorar.
                    `;

     const vision = `Convertirme en el habilitador tecnológico definitivo de la organización, transformando la infraestructura de TI
      de un centro de costo complejo en un ecosistema de servicios automatizado, invisible y bajo demanda. Visualizamos un futuro
       donde cualquier equipo de desarrollo pueda desplegar soluciones globales, seguras y altamente escalables en cuestión de minutos
       , eliminando por completo la fricción operativa y garantizando la máxima eficiencia financiera y el cumplimiento normativo
        de forma nativa`;

    return(
        <>
           <div className="">
                <Hero title={"About Us"} image={""} className=""/>                
            </div> 

            <div className=" ssm:px-10 ssm:pt-10 md:pt-10 md:pb-10 md:px-10 md:pr-10">
                <div class=" bg-neutral-primary-soft p-6 border border-default
                  md:rounded-base shadow-xs  ">
                    <img class="object-cover rounded-lg md:w-120 md:translate-x-100 ssm:w-100" src="src/assets/CloudServices.jpg" alt=""/>
                    <div class=" md:p-4 ssm:w-60 md:w-full my-4 text-justify ">
                        <h5 class="mb-2 text-2xl pt-5 font-bold tracking-tight text-heading">La nube es el trampoling al éxito!</h5>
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
                            <h3 class="text-lg font-semibold text-heading pt-10">MISSION</h3>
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