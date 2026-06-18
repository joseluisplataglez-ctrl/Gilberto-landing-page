// ui elements
import Title from "./Title";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function Hero({ title, image, className = "" }) {
  return (
    <div
      className="bg-cover bg-center bg-white  lg:h-50"
    >
      <div className=" container max-w-4xl mx-auto flex relative space-x-60 md:justify-center ssm:justify-center ssm:items-center ssm:w-96 h-full">
        {[...Array(3)].map((_, index) => (
        <FontAwesomeIcon 
          key={index}
          icon="fa-brands fa-cloudversify" 
          className="md:text-6xl ssm:text-2xl text-blue-500 shadow-blue-800" 
        />
      ))}
      </div>
    </div>
  );
}