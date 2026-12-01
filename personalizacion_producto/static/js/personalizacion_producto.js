let show_form_set_value_campo_personalizacion = pkcampo => {
    let control = $(`#form-control-${pkcampo}-template`).html();
    let template = Handlebars.compile($("#form-control-update-template").html());
    let body = template({control, pkcampo});
    openPanel(body, "Actualización de Valor de Campo de Personalización");
}

let toogle_size_producto_model = () => {
    let el = $('#producto-svg');
    if (el.hasClass('col-sm-6')) {
        el.removeClass('col-sm-6')
            .removeClass('offset-sm-3')
            .addClass('col-sm-12');
    } else {
        el.removeClass('col-sm-12')
            .addClass('col-sm-6')
            .addClass('offset-sm-3');
    }
}

let display_color_palette = (event, pkpaleta) => {
    stopPropagation(event);
    $(`#contenedor-parte-paleta-${pkpaleta}`).removeClass('d-none');
    $(`#paletas-btn-group`).addClass('d-none');
}

let hide_color_palettes = (event) => {
    stopPropagation(event);
    $('.contenedor-parte-paleta').addClass('d-none');
    $(`#paletas-btn-group`).removeClass('d-none');
}

let abre_campos_usuario = () => {
    $(`#campos-in`).addClass('d-none');
    $(`#campos-usuario`).removeClass('d-none');
}
