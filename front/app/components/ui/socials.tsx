import { FaInstagram, FaWhatsapp, FaFacebook, FaTiktok } from 'react-icons/fa';
import { MdOutlineMail } from 'react-icons/md';
import { Button } from './button';

export function SocialMedias() {
    return (<div className="flex flex-wrap items-center justify-center gap-1">
        <a className="group grid size-10 place-items-center sm:size-11" href="https://www.instagram.com/manualidades.el.arca/" target='_blank'><FaInstagram className="group-hover:text-primaryhover text-gray-500  transition-colors text-2xl " /></a>
        <a className="group grid size-10 place-items-center sm:size-11" href="https://wa.me/5517965905?text=Hola%20vi%20su%20página%20y%20quiero%20hacer%20una%20cotización" target='_blank'><FaWhatsapp className="group-hover:text-primaryhover text-gray-500  transition-colors text-2xl" /></a>
        <a className="group grid size-10 place-items-center sm:size-11" href="https://www.facebook.com/ManualidadesElArca" target='_blank'><FaFacebook className="group-hover:text-primaryhover text-gray-500  transition-colors text-2xl" /></a>
        <a className="group grid size-10 place-items-center sm:size-11" href="https://www.tiktok.com/@yayita4697" target='_blank'><FaTiktok className="group-hover:text-primaryhover text-gray-500  transition-colors text-2xl" /></a>
        <a className="group grid size-10 place-items-center sm:size-11" href="mailto:elarca.manualidades@gmail.com" target='_blank'><MdOutlineMail className="group-hover:text-primaryhover text-gray-500  transition-colors text-2xl" /></a>
    </div>)
}
