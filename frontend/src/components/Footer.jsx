import React from 'react';

function Footer() {
  return (
    <footer id="footer-info">
      <div className="footer-logo">
        <a href="index.html" aria-label="Logo Starbucks" id="logo-footer"></a>
      </div>
      <div className="footer-contenido">
        <div className="footer-menu">
          <a href="#historia">Sobre Nosotros</a>
          <a href="">Favoritos</a>
          <a href="#"><i className="bi bi-globe"></i></a>
        </div>
        <div className="footer-enlaces">
          <a href="#">Cookies</a>
          <a href="#">Política de Privacidad</a>
          <a href="#">Términos de uso</a>
          <a href="#">Starbucks.com.ar</a>
        </div>
        <small className="footer-legal">
          Starbucks® y el logo de la sirena son marcas registradas por Starbucks, utilizadas bajo licencia por Nestlé. Todos los derechos reservados.<br />
          Pike Place es una marca comercial registrada de the Pike Place market pda, utilizada bajo licencia por Nestlé.<br />
          Nespresso® y NESCAFÉ® Dolce Gusto® son marcas registradas de Société des Produits Nestlé S.A.<br />
          El resto de las marcas son propiedad de sus dueños.
        </small>
      </div>
    </footer>
  );
}

export default Footer;