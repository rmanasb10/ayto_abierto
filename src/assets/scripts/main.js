/**
 * Import dependencies from node_modules
 * see commented examples below
 */

// import 'some-node-module';
// import SomeModule from 'some-node-module';
import { format, formatDistanceToNow, isPast, isToday, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
/**
 * Write any other JavaScript below
 */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form.needs-validation').forEach((formulario) => {
    formulario.addEventListener('submit', (evento) => {
      evento.preventDefault();
      if (!formulario.checkValidity()) {
        formulario.classList.add('was-validated');
        return;
      }
      const confirmacion = formulario.querySelector('[data-confirmacion]');
      if (confirmacion) {
        confirmacion.classList.remove('d-none');
      }
    });
  });

  const filasActividad = document.querySelectorAll('[data-fecha-actividad]');
  filasActividad.forEach((fila) => {
    const fechaIso = fila.getAttribute('data-fecha-actividad');
    const fechaEvento = parseISO(fechaIso);
    // 1. Formatear la fecha completa en español (ej: "Sábado, 18 de abril")
    const etiquetaFecha = fila.querySelector('.programa__fecha');
    if (etiquetaFecha) {
      const fechaFormateada = format(fechaEvento, "EEEE, d 'de' MMMM", { locale: es });
      etiquetaFecha.textContent = fechaFormateada.charAt(0).toUpperCase() + fechaFormateada.slice(1);
    }
  });
});
