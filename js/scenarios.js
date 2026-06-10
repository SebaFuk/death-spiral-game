/* === SCENARIOS ===
 * Templates con slots: {LUGAR} {NPC} {OBJETO} {DEFECTO} {HABILIDAD} {PROFESION} {NOMBRE}
 * Cada opción tiene impact tag para el consequence engine.
 */

const SCENARIO_TEMPLATES = [

  {
    id: 'velorio_billetera',
    text: "Estás en {LUGAR}. {NPC} se te acerca y te pide ayuda para robar la billetera del muerto. Tu defecto de '{DEFECTO}' complica todo.",
    options: [
      { text: "Aceptar y robar juntos", impact: "violencia" },
      { text: "Negarte llorando", impact: "cobarde" },
      { text: "Robar y delatar al otro", impact: "traicion" }
    ]
  },

  {
    id: 'cura_drogas',
    text: "Un cura villero te ofrece {OBJETO} a cambio de cuidarle un paquete sospechoso. Tu profesión de {PROFESION} te hace dudar.",
    options: [
      { text: "Aceptar y abrir el paquete", impact: "estupido" },
      { text: "Llevarlo sin preguntar", impact: "social" },
      { text: "Llamar a la policía", impact: "traicion" }
    ]
  },

  {
    id: 'pelea_bondi',
    text: "Subís al bondi y {NPC} te empieza a empujar para sacarte el asiento. Tu habilidad de '{HABILIDAD}' podría servir.",
    options: [
      { text: "Cagarlo a piñas", impact: "violencia" },
      { text: "Hacerte el dormido", impact: "cobarde" },
      { text: "Usar tu habilidad rara", impact: "estupido" }
    ]
  },

  {
    id: 'asado_familia',
    text: "Estás en {LUGAR}. Tu tío golpeador te grita que vayas a buscar más vino. Sabés que tiene {OBJETO} escondido para 'el postre'.",
    options: [
      { text: "Ir al chino sin chistar", impact: "cobarde" },
      { text: "Enfrentarlo y mandarlo al carajo", impact: "violencia" },
      { text: "Robarle el objeto primero", impact: "traicion" }
    ]
  },

  {
    id: 'dealer_deuda',
    text: "Tu dealer te encara en {LUGAR} reclamándote $8000 que le debés. Tu '{DEFECTO}' no ayuda en negociaciones.",
    options: [
      { text: "Ofrecerle un favor sucio", impact: "social" },
      { text: "Salir corriendo", impact: "cobarde" },
      { text: "Atacarlo con {OBJETO}", impact: "violencia" }
    ]
  },

  {
    id: 'monja_secreto',
    text: "Una monja te ve en {LUGAR} y te susurra que sabe lo que hiciste el martes pasado. Amenaza con contarlo a menos que la ayudes con algo turbio.",
    options: [
      { text: "Hacer lo que pide la monja", impact: "social" },
      { text: "Matarla con {OBJETO}", impact: "violencia" },
      { text: "Confesar todo en voz alta", impact: "estupido" }
    ]
  },

  {
    id: 'nene_droga',
    text: "Un nene de 8 años te ofrece {OBJETO} por 200 pesos en {LUGAR}. Te dice que su mamá lo manda.",
    options: [
      { text: "Comprarle al pibe", impact: "social" },
      { text: "Llevarlo a la policía", impact: "traicion" },
      { text: "Robarle y huir", impact: "violencia" }
    ]
  },

  {
    id: 'jubilada_testamento',
    text: "Una abuela demente del PAMI te confunde con su hijo muerto y quiere firmarte el testamento ahí mismo. Tu habilidad de '{HABILIDAD}' es relevante.",
    options: [
      { text: "Aceptar y seguirle el juego", impact: "traicion" },
      { text: "Aclararle quién sos", impact: "cobarde" },
      { text: "Pedirle plata directamente", impact: "social" }
    ]
  },

  {
    id: 'velorio_borracho',
    text: "En {LUGAR}, tu tía Berta borracha empieza a decir en voz alta que vos sos hijo de tu tío, no de tu padre. Todos te miran.",
    options: [
      { text: "Cachetearla delante de todos", impact: "violencia" },
      { text: "Salir corriendo llorando", impact: "cobarde" },
      { text: "Confirmar el rumor y reírte", impact: "estupido" }
    ]
  },

  {
    id: 'sicario_oferta',
    text: "{NPC} te ofrece $50000 por liquidar a un viejo del barrio. Te muestra {OBJETO} como pago adelantado. Tu '{DEFECTO}' complica todo.",
    options: [
      { text: "Aceptar el trabajo", impact: "violencia" },
      { text: "Rechazar y huir", impact: "cobarde" },
      { text: "Aceptar, cobrar y no hacerlo", impact: "traicion" }
    ]
  },

  {
    id: 'aborto_clandestino',
    text: "Tu prima te llama desde {LUGAR}. Tiene un aborto clandestino en marcha y necesita {OBJETO} urgente. No hay nadie más.",
    options: [
      { text: "Ir y ayudarla", impact: "social" },
      { text: "Decirle que vaya al hospital", impact: "cobarde" },
      { text: "Filmarlo para vender el video", impact: "traicion" }
    ]
  },

  {
    id: 'comisaria_amenaza',
    text: "El cabo de la comisaría te tiene contra la pared. Te dice que si no le pagás $5000, te planta {OBJETO} en el bolsillo.",
    options: [
      { text: "Pagar y rogar misericordia", impact: "cobarde" },
      { text: "Escupirle en la cara", impact: "violencia" },
      { text: "Ofrecerle delatar a un vecino", impact: "traicion" }
    ]
  },

  {
    id: 'cementerio_oro',
    text: "Estás en {LUGAR} con {NPC}. Te propone abrir una tumba reciente para sacar el oro de los dientes. Tu habilidad de '{HABILIDAD}' aplica.",
    options: [
      { text: "Cavar como loco", impact: "violencia" },
      { text: "Solo mirar y rezar", impact: "cobarde" },
      { text: "Quedarte con todo y dejar al otro", impact: "traicion" }
    ]
  },

  {
    id: 'iglesia_pastor',
    text: "El pastor evangélico de {LUGAR} te llama 'hermano' y te pide donar el aguinaldo entero. Si no, dice que vas a ir al infierno (más rápido).",
    options: [
      { text: "Donar todo y quedarte sin guita", impact: "cobarde" },
      { text: "Robarle el micrófono y huir", impact: "violencia" },
      { text: "Acusarlo de tocarte de niño", impact: "estupido" }
    ]
  },

  {
    id: 'borda_paciente',
    text: "Estás de visita en el Borda. Un paciente esquizofrénico te jura que sos su hermano gemelo perdido y te ofrece {OBJETO} como prueba.",
    options: [
      { text: "Aceptar ser su hermano", impact: "estupido" },
      { text: "Quitarle el objeto y huir", impact: "traicion" },
      { text: "Llamar a la enfermera sádica", impact: "social" }
    ]
  },

  {
    id: 'travesti_paco',
    text: "Una travesti adicta al paco te corre con {OBJETO} en la Av. Sarmiento. Quiere $500 o tu cabeza. Tu '{DEFECTO}' no ayuda.",
    options: [
      { text: "Negociar bajando el precio", impact: "social" },
      { text: "Correr más rápido que ella", impact: "cobarde" },
      { text: "Forcejear con todo", impact: "violencia" }
    ]
  },

  {
    id: 'rifa_trucha',
    text: "Tu primo te quiere vender 50 rifas truchas para 'el viaje de egresados de su hijo' (no tiene hijos). El número premiado ya está cantado.",
    options: [
      { text: "Comprar las 50 y rifarlas vos", impact: "estupido" },
      { text: "Denunciarlo en la comisaría", impact: "traicion" },
      { text: "Rechazar amablemente", impact: "cobarde" }
    ]
  },

  {
    id: 'casino_apuesta',
    text: "En {LUGAR} estás a punto de apostar el último billete a la ruleta. {NPC} te susurra que el croupier hace trampa con el rojo.",
    options: [
      { text: "Apostar todo al negro", impact: "estupido" },
      { text: "Retirarte y guardar la plata", impact: "cobarde" },
      { text: "Acusar al croupier en voz alta", impact: "violencia" }
    ]
  },

  {
    id: 'velorio_falso',
    text: "Te invitan a {LUGAR} pensando que es un velorio. Cuando entrás, descubrís que es una secta esperando un sacrificio voluntario. Te aplauden.",
    options: [
      { text: "Subir al altar resignado", impact: "estupido" },
      { text: "Escapar rompiendo una ventana", impact: "cobarde" },
      { text: "Ofrecer a {NPC} en tu lugar", impact: "traicion" }
    ]
  },

  {
    id: 'kiosco_armas',
    text: "El kiosquero ruso te muestra debajo del mostrador {OBJETO} y te ofrece comprarlo por 'precio amigo'. Te guiña el ojo cómplice.",
    options: [
      { text: "Comprarlo por las dudas", impact: "social" },
      { text: "Salir corriendo del kiosco", impact: "cobarde" },
      { text: "Llamar a la cana desde afuera", impact: "traicion" }
    ]
  },

  {
    id: 'hospital_morfina',
    text: "Estás internado y descubrís que la enfermera vende morfina del pibe del coma de al lado. Te ofrece una dosis si la cubrís.",
    options: [
      { text: "Aceptar el porro químico", impact: "social" },
      { text: "Denunciarla al médico", impact: "traicion" },
      { text: "Pedirle dos dosis y vendér una", impact: "estupido" }
    ]
  },

  {
    id: 'cuneta_pibe',
    text: "En {LUGAR} ves un pibe inconsciente con {OBJETO} al lado y la billetera abierta. Nadie más mira. Tu '{DEFECTO}' te hace sospechar.",
    options: [
      { text: "Llevarte la billetera", impact: "traicion" },
      { text: "Llamar a una ambulancia", impact: "cobarde" },
      { text: "Patearlo a ver si se mueve", impact: "violencia" }
    ]
  },

  {
    id: 'asilo_vieja',
    text: "Una vieja del geriátrico te pide que la ayudes a tirarse del balcón. 'No aguanto más.' Tu habilidad de '{HABILIDAD}' te complica decidir.",
    options: [
      { text: "Empujarla suavemente", impact: "violencia" },
      { text: "Llamar a la enfermera", impact: "cobarde" },
      { text: "Quedarte con su anillo primero", impact: "traicion" }
    ]
  },

  {
    id: 'barrabrava_paliza',
    text: "Tres barrabravas de la 12 te encaran en {LUGAR}. Te confunden con un hincha del Bicho. Solo tenés {OBJETO}.",
    options: [
      { text: "Atacar al más grande primero", impact: "violencia" },
      { text: "Llorar y suplicar", impact: "cobarde" },
      { text: "Cantar el himno de Boca desafinado", impact: "estupido" }
    ]
  },

  {
    id: 'tia_herencia',
    text: "Tu tía moribunda te firma todo en su lecho. Tu prima entra justo y ve la escena. Tiene {OBJETO} en la mano.",
    options: [
      { text: "Negociar mitad y mitad", impact: "social" },
      { text: "Salir corriendo con el papel", impact: "cobarde" },
      { text: "Empujar a la prima por la ventana", impact: "violencia" }
    ]
  },

  {
    id: 'subte_indigente',
    text: "En el subte un linyera te empieza a oler la nuca. {NPC} mira y se ríe. Tu '{DEFECTO}' empeora la escena.",
    options: [
      { text: "Pegarle un codazo en la cara", impact: "violencia" },
      { text: "Bajarte en la próxima", impact: "cobarde" },
      { text: "Olfatearlo vos también", impact: "estupido" }
    ]
  },

  {
    id: 'iglesia_robo',
    text: "Estás en {LUGAR} y ves que el cura deja el cepillo lleno de billetes sin vigilancia. {NPC} entra y te ve mirando.",
    options: [
      { text: "Robar todo y huir", impact: "traicion" },
      { text: "Avisarle al cura", impact: "cobarde" },
      { text: "Compartir el botín con {NPC}", impact: "social" }
    ]
  },

  {
    id: 'velorio_amante',
    text: "En el velorio de tu padre aparece su amante con un bebé que es claramente tu hermano. Tu madre todavía no se dio cuenta.",
    options: [
      { text: "Echarla a los gritos", impact: "violencia" },
      { text: "Pretender que no la viste", impact: "cobarde" },
      { text: "Pedirle el ADN y reclamarle herencia", impact: "traicion" }
    ]
  },

  {
    id: 'banco_atraco',
    text: "Estás en la cola del banco. Entra {NPC} con {OBJETO} gritando 'al piso'. Tu '{DEFECTO}' te paraliza.",
    options: [
      { text: "Intentar ser héroe", impact: "estupido" },
      { text: "Tirarte al piso llorando", impact: "cobarde" },
      { text: "Ofrecerte como rehén voluntario", impact: "social" }
    ]
  },

  {
    id: 'cancha_pelea',
    text: "En la cancha te toca al lado un hincha contrario. Te empieza a empujar. Tu habilidad de '{HABILIDAD}' podría ayudar o no.",
    options: [
      { text: "Romperle una botella en la cabeza", impact: "violencia" },
      { text: "Cambiarse de tribuna llorando", impact: "cobarde" },
      { text: "Robarle el celular en el caos", impact: "traicion" }
    ]
  },

  {
    id: 'fiesta_15',
    text: "Sos invitado a un cumpleaños de 15 en {LUGAR}. La quinceañera te susurra que está embarazada de su tío. Te pide consejo.",
    options: [
      { text: "Aconsejarle aborto clandestino", impact: "social" },
      { text: "Contárselo a los padres", impact: "traicion" },
      { text: "Ofrecerte a ser el padre falso", impact: "estupido" }
    ]
  },

  {
    id: 'hospital_pibe',
    text: "Estás internado y un pibe de la cama de al lado te pide morfina. Dice que se va a morir igual y quiere irse 'tranquilo'.",
    options: [
      { text: "Robar morfina de enfermería", impact: "social" },
      { text: "Llamar al médico", impact: "cobarde" },
      { text: "Ahogarlo con la almohada y quedarte con la morfina", impact: "violencia" }
    ]
  },

  {
    id: 'taller_mecanico',
    text: "El mecánico te muestra que tu auto tiene {OBJETO} escondido en el motor. No sabés quién lo puso. Tu '{DEFECTO}' te delata.",
    options: [
      { text: "Decirle que lo deje", impact: "estupido" },
      { text: "Pedirle que lo tire y huir", impact: "cobarde" },
      { text: "Comprárselo y venderlo vos", impact: "traicion" }
    ]
  },

  {
    id: 'tio_acoso',
    text: "En {LUGAR}, tu tío borracho te empieza a tocar la pierna 'sin querer'. Tu '{DEFECTO}' lo excita más, dice.",
    options: [
      { text: "Romperle la cabeza con {OBJETO}", impact: "violencia" },
      { text: "Aguantar y rezar que pase", impact: "cobarde" },
      { text: "Chantajearlo después con fotos", impact: "traicion" }
    ]
  },

  {
    id: 'colectivero_loco',
    text: "El colectivero del 60 maneja a 140 por la 9 de Julio y se ríe solo. Vos sos el único pasajero. {NPC} no contesta el celular.",
    options: [
      { text: "Pedirle que pare gritando", impact: "cobarde" },
      { text: "Tirársele encima al volante", impact: "violencia" },
      { text: "Filmar todo para Instagram", impact: "estupido" }
    ]
  },

  {
    id: 'cura_confesion',
    text: "Vas a confesarte por puro aburrimiento. El cura del otro lado te dice 'hola, soy tu primo el que abusabas en la infancia'.",
    options: [
      { text: "Negar todo y huir", impact: "cobarde" },
      { text: "Romperle el confesionario", impact: "violencia" },
      { text: "Pedirle disculpas y un favor", impact: "social" }
    ]
  },

  {
    id: 'plaza_pelea',
    text: "En {LUGAR} ves a {NPC} pegándole a un perro. Tu '{DEFECTO}' te hace dudar de intervenir. El perro te mira pidiendo ayuda.",
    options: [
      { text: "Atacarlo con todo", impact: "violencia" },
      { text: "Mirar para otro lado", impact: "cobarde" },
      { text: "Robarle el perro lastimado y venderlo", impact: "traicion" }
    ]
  },

  {
    id: 'pasaje_droga',
    text: "{NPC} te ofrece $5000 por llevar {OBJETO} de Once a Liniers en bondi. Sin preguntas. Tu '{DEFECTO}' te hace sospechoso visualmente.",
    options: [
      { text: "Aceptar y llevarlo", impact: "social" },
      { text: "Rechazar tartamudeando", impact: "cobarde" },
      { text: "Aceptar y traicionarlo después", impact: "traicion" }
    ]
  },

  {
    id: 'casa_robada',
    text: "Volvés a casa y la encontrás revuelta. {NPC} sale del baño con tu plasma. Te ve y sonríe. Tu '{DEFECTO}' lo divierte.",
    options: [
      { text: "Atacarlo con lo que tengas a mano", impact: "violencia" },
      { text: "Dejarlo irse y llamar después al seguro", impact: "cobarde" },
      { text: "Ofrecerle ayudarlo a robar más", impact: "estupido" }
    ]
  },

  {
    id: 'farmacia_receta',
    text: "Vas a la farmacia y la farmacéutica te dice que tu medicación 'ya no la cubren'. Sin pastillas no llegás al fin de semana.",
    options: [
      { text: "Robar las pastillas y correr", impact: "violencia" },
      { text: "Suplicar de rodillas", impact: "cobarde" },
      { text: "Acostarte con la farmacéutica por las pastillas", impact: "social" }
    ]
  },

  {
    id: 'examen_droga',
    text: "Te llaman a hacer un control antidrogas en el trabajo. Tenés cocaína hasta en las cejas. {NPC} te ofrece {OBJETO} (orina ajena).",
    options: [
      { text: "Comprar la orina trucha", impact: "social" },
      { text: "Confesar todo y aceptar el despido", impact: "cobarde" },
      { text: "Romperle la cara al supervisor", impact: "violencia" }
    ]
  },

  {
    id: 'cita_tinder',
    text: "Vas a una cita de Tinder en {LUGAR}. La persona resulta ser tu prima hermana. Ella te reconoce inmediatamente y sonríe.",
    options: [
      { text: "Seguir la cita como si nada", impact: "estupido" },
      { text: "Huir por la ventana del baño", impact: "cobarde" },
      { text: "Chantajearla con contárselo a la familia", impact: "traicion" }
    ]
  },

  {
    id: 'lavadero_dinero',
    text: "Tu jefe del lavadero te pide que metas $500.000 al banco como propios. Comisión: 5%. Tu '{DEFECTO}' hace que la cajera te mire raro.",
    options: [
      { text: "Aceptar y meterlos", impact: "social" },
      { text: "Quedarte con todo y desaparecer", impact: "traicion" },
      { text: "Rechazar y avisar a la AFIP", impact: "cobarde" }
    ]
  },

  {
    id: 'cumpleaños_propio',
    text: "Es tu cumpleaños. Nadie vino. Tu madre te llama diciendo que se olvidó. {NPC} aparece con {OBJETO} 'para celebrar'.",
    options: [
      { text: "Aceptar y emborracharte con un desconocido", impact: "estupido" },
      { text: "Llorar y echarlo", impact: "cobarde" },
      { text: "Cobrarle por entrar a tu casa", impact: "social" }
    ]
  },

  {
    id: 'parto_inesperado',
    text: "Una mujer entra en labor de parto en {LUGAR}. Te mira y te dice 'ayudame, vos sos {PROFESION}'. Tu habilidad de '{HABILIDAD}' no aplica realmente.",
    options: [
      { text: "Intentar el parto sin saber", impact: "estupido" },
      { text: "Salir corriendo a buscar ayuda", impact: "cobarde" },
      { text: "Robarle la cartera mientras grita", impact: "traicion" }
    ]
  },

  {
    id: 'incendio_local',
    text: "Estás en {LUGAR} y empieza un incendio. {NPC} grita 'soy claustrofóbico, no puedo moverme'. Tu '{DEFECTO}' te hace lento.",
    options: [
      { text: "Cargarlo en hombros", impact: "social" },
      { text: "Salir solo lo más rápido posible", impact: "cobarde" },
      { text: "Robar la caja registradora antes de irte", impact: "traicion" }
    ]
  },

  {
    id: 'monja_secretos',
    text: "Una monja chilena del asilo te confiesa que las otras monjas envenenan a los viejos para liberar camas. Te pide ayuda.",
    options: [
      { text: "Ayudarla a denunciar", impact: "cobarde" },
      { text: "Unirte al envenenamiento por plata", impact: "violencia" },
      { text: "Chantajear a las monjas a cambio de silencio", impact: "traicion" }
    ]
  },

  {
    id: 'casino_truco',
    text: "En el casino flotante {NPC} te susurra cómo hacer trampa al blackjack. Necesitás {OBJETO} para que funcione.",
    options: [
      { text: "Probar la trampa con todo", impact: "estupido" },
      { text: "Apostar honesto y perder", impact: "cobarde" },
      { text: "Delatar a {NPC} al gerente por una propina", impact: "traicion" }
    ]
  },

  {
    id: 'velorio_robo_zapatos',
    text: "En el velorio de {NPC}, ves que el muerto tiene zapatos Nike nuevos. Nadie los está mirando. Tu '{DEFECTO}' hace ruido al caminar.",
    options: [
      { text: "Cambiárselos por los tuyos rotos", impact: "traicion" },
      { text: "Rezar y olvidar", impact: "cobarde" },
      { text: "Llevarte también el cinto y el reloj", impact: "violencia" }
    ]
  },

  {
    id: 'curandero_consulta',
    text: "Vas al curandero del barrio. Te dice que tu mala suerte se cura sacrificando {OBJETO} con sangre de {NPC}. Pide $3000 por adelantado.",
    options: [
      { text: "Pagar y hacer el sacrificio", impact: "estupido" },
      { text: "Pedir reembolso y huir", impact: "cobarde" },
      { text: "Robarle al curandero y vender la cura tú mismo", impact: "traicion" }
    ]
  },

  {
    id: 'jubilada_sex',
    text: "Una jubilada del PAMI te ofrece $2000 por 'pasar la tarde'. Tu '{DEFECTO}' la pone caliente, dice. Su esposo está en coma.",
    options: [
      { text: "Aceptar la plata fácil", impact: "social" },
      { text: "Negarte con asco", impact: "cobarde" },
      { text: "Aceptar y robarle todo después", impact: "traicion" }
    ]
  },

  {
    id: 'cementerio_clandestino',
    text: "{NPC} te lleva a un cementerio clandestino atrás del basural. Hay {OBJETO} listo. Te dice 'ayudame a enterrar esto, después te explico'.",
    options: [
      { text: "Cavar sin preguntar", impact: "violencia" },
      { text: "Preguntar qué es y salir corriendo si responde", impact: "cobarde" },
      { text: "Pedirle 50% del 'asunto'", impact: "traicion" }
    ]
  },

  {
    id: 'whatsapp_amenaza',
    text: "Te llega un audio de WhatsApp: 'sabemos lo de tu hermana, te queremos ver mañana en {LUGAR} con $20.000'. No tenés hermana.",
    options: [
      { text: "Ir igual con el cuchillo escondido", impact: "violencia" },
      { text: "Cambiar de número y huir del barrio", impact: "cobarde" },
      { text: "Responder con fotos íntimas para confundir", impact: "estupido" }
    ]
  },

  {
    id: 'pelea_panchero',
    text: "En la calle un panchero te discute por $50 de vuelto. Saca {OBJETO} debajo del carrito. Tu habilidad de '{HABILIDAD}' es irrelevante.",
    options: [
      { text: "Tirar el carrito al piso", impact: "violencia" },
      { text: "Dejar la plata y huir", impact: "cobarde" },
      { text: "Robarle el pancho mientras pelea", impact: "estupido" }
    ]
  },

  {
    id: 'asado_amigos',
    text: "En un asado con amigos descubrís que la carne es de perro. {NPC} se ríe y dice 'comé tranquilo, vos sos del barrio'.",
    options: [
      { text: "Seguir comiendo como si nada", impact: "estupido" },
      { text: "Vomitar en la parrilla", impact: "cobarde" },
      { text: "Denunciar todo al INTI", impact: "traicion" }
    ]
  },

  {
    id: 'oficina_jefe',
    text: "Tu jefe te llama a la oficina. Te dice 'o te acostás conmigo o estás despedido'. Tu '{DEFECTO}' lo motiva más, asegura.",
    options: [
      { text: "Renunciar con dignidad", impact: "cobarde" },
      { text: "Aceptar por la guita", impact: "social" },
      { text: "Grabarlo y extorsionarlo", impact: "traicion" }
    ]
  },

  {
    id: 'bar_pelea',
    text: "En un bar de Liniers te discuten porque mirás a la novia del más grande. Vos no miraste nada. Tu '{DEFECTO}' lo enfurece más.",
    options: [
      { text: "Confesar y aceptar la trompada", impact: "cobarde" },
      { text: "Tirar primero con la silla", impact: "violencia" },
      { text: "Llamar a tu primo del barrio para venir", impact: "social" }
    ]
  },

  {
    id: 'denuncia_falsa',
    text: "Te llega una citación. {NPC} te denunció por algo que no hiciste pero que sonó interesante. El juez es un viejo conocido.",
    options: [
      { text: "Sobornar al juez", impact: "social" },
      { text: "Defenderte solo sin abogado", impact: "estupido" },
      { text: "Hacer una contradenuncia inventada", impact: "traicion" }
    ]
  },

  {
    id: 'velorio_propio',
    text: "Te despertás en {LUGAR}. Estás en un cajón. La gente llora. Aparentemente estás muerto pero te despertaste. {NPC} te ve mover.",
    options: [
      { text: "Salir gritando del cajón", impact: "estupido" },
      { text: "Quedarte quieto a ver qué pasa", impact: "cobarde" },
      { text: "Pedirle a {NPC} que te ayude a cobrar el seguro", impact: "traicion" }
    ]
  },

  {
    id: 'colegio_padres',
    text: "Vas a la reunión de padres del colegio (no tenés hijos). La directora te confunde con el padre de un alumno problemático.",
    options: [
      { text: "Seguir el juego para ver qué pasa", impact: "estupido" },
      { text: "Aclarar todo avergonzado", impact: "cobarde" },
      { text: "Acusar al pibe de cosas horribles", impact: "violencia" }
    ]
  },

  {
    id: 'colombiano_negocio',
    text: "Un colombiano del barrio te ofrece sociedad en un emprendimiento. Tipo MLM pero más turbio. Inversión: $10.000.",
    options: [
      { text: "Meter todo lo que tenés", impact: "estupido" },
      { text: "Decirle que lo pensás", impact: "cobarde" },
      { text: "Aceptar y estafarlo primero", impact: "traicion" }
    ]
  },

  // === LOTE +100 ===

  { id: 'pelea_vecina', text: "{NPC} te grita desde el balcón que sos un parásito. Toda la cuadra escucha. Tu '{DEFECTO}' la inspira a más insultos.",
    options: [{ text: "Tirarle una piedra", impact: "violencia" }, { text: "Entrar a tu casa llorando", impact: "cobarde" }, { text: "Acostarte con su marido en venganza", impact: "traicion" }] },

  { id: 'kioskero_droga', text: "El kioskero te muestra debajo del mostrador {OBJETO} envuelto en diario. 'Te lo dejo por 800', te dice guiñando.",
    options: [{ text: "Comprarlo sin preguntar", impact: "social" }, { text: "Rechazarlo y avisar a la policía", impact: "traicion", setFlags: ['policia_busca'] }, { text: "Robarle a punta de cuchillo", impact: "violencia" }] },

  { id: 'colegio_alumno', text: "Un alumno de 14 años te ofrece sexo por $500 en {LUGAR}. Dice que su mamá lo manda. Tu '{DEFECTO}' lo divierte.",
    options: [{ text: "Negarse y huir traumado", impact: "cobarde" }, { text: "Llevarlo a la comisaría", impact: "traicion" }, { text: "Aceptar y arruinarte la vida", impact: "estupido", setFlags: ['policia_busca'] }] },

  { id: 'novia_embarazo', text: "Tu novia te dice que está embarazada de tres meses. Vos llevás 6 sin verla. Las cuentas no cierran.",
    options: [{ text: "Aceptar la paternidad", impact: "social", setFlags: ['gano_plata'] }, { text: "Negarlo todo agresivamente", impact: "traicion" }, { text: "Ofrecerle plata para abortar", impact: "social" }] },

  { id: 'subte_pelea', text: "En el subte un linyera te pide guita. Le decís que no. Te tira {OBJETO} a la cabeza. Sangrás. {NPC} filma todo.",
    options: [{ text: "Golpearlo en el piso del vagón", impact: "violencia", setFlags: ['policia_busca'] }, { text: "Bajarte llorando en la siguiente", impact: "cobarde" }, { text: "Pedirle a {NPC} que borre el video", impact: "social" }] },

  { id: 'casino_dealer', text: "El dealer del casino te muestra cómo trampear al black jack. Pide 30% de comisión. Tu '{HABILIDAD}' lo convence.",
    options: [{ text: "Aceptar la sociedad turbia", impact: "social", setFlags: ['gano_plata', 'extorsionado'] }, { text: "Delatarlo al gerente", impact: "traicion" }, { text: "Apostar limpio y perder todo", impact: "estupido" }] },

  { id: 'tio_militar', text: "Tu tío militar retirado te confiesa que tiene cuerpos enterrados en su quinta. Te pide ayuda para mudarlos antes de que reabran la causa.",
    options: [{ text: "Ayudarlo en silencio", impact: "social" }, { text: "Denunciarlo a derechos humanos", impact: "traicion", setFlags: ['gano_plata'] }, { text: "Chantajearlo de por vida", impact: "traicion", setFlags: ['gano_plata', 'mato_a_alguien'] }] },

  { id: 'farmacia_robo', text: "En la farmacia tres pibes te apuntan con {OBJETO} pidiendo plata. La farmacéutica te mira esperando que reacciones.",
    options: [{ text: "Atacar al líder", impact: "violencia", setFlags: ['mato_a_alguien'] }, { text: "Entregar todo y tirarse al piso", impact: "cobarde" }, { text: "Sumarte al robo", impact: "traicion", setFlags: ['policia_busca'] }] },

  { id: 'velorio_apuesta', text: "En el velorio del Negro Cucinelli, {NPC} te propone apostar cuánto tarda la viuda en encamarse con el primo. Pone $500.",
    options: [{ text: "Apostar y manipular el resultado", impact: "traicion", setFlags: ['gano_plata'] }, { text: "Indignarte y armar escándalo", impact: "cobarde" }, { text: "Acostarte vos primero con la viuda", impact: "estupido" }] },

  { id: 'pollería_dudosa', text: "El carnicero te muestra el sótano. Hay cuerpos que no son de pollo. Te dice 'guardame el secreto y comés gratis de por vida'.",
    options: [{ text: "Aceptar el trato", impact: "social", setFlags: ['gano_plata'] }, { text: "Denunciar a bromatología", impact: "traicion" }, { text: "Pedirle ser su asistente", impact: "estupido", setFlags: ['mato_a_alguien'] }] },

  { id: 'cura_homosexual', text: "El cura del barrio te encara: 'sé que sos gay, pero yo también. Si no me acostás, te denuncio con tu familia'. Tu '{DEFECTO}' lo confunde.",
    options: [{ text: "Aceptar y traicionarlo después", impact: "traicion", setFlags: ['extorsionado'] }, { text: "Rechazar y huir", impact: "cobarde", setFlags: ['extorsionado'] }, { text: "Matarlo en la sacristía", impact: "violencia", setFlags: ['mato_a_alguien'] }] },

  { id: 'hijo_drogadicto', text: "Tu hijo de 16 te pide $5000 'para un curso'. Tenés certeza que es para paco. Tu '{DEFECTO}' te impide pensarlo claro.",
    options: [{ text: "Darle la plata para que se calle", impact: "social" }, { text: "Cagarlo a piñas en plena cena", impact: "violencia" }, { text: "Denunciarlo a la cana para que se asuste", impact: "traicion" }] },

  { id: 'jubilada_oferta', text: "Una jubilada del PAMI te ofrece $3000 por sexo y desayuno completo. Tu '{DEFECTO}' la motiva más, dice.",
    options: [{ text: "Aceptar y comer rico", impact: "social", setFlags: ['gano_plata'] }, { text: "Aceptar y robarle todo después", impact: "traicion", setFlags: ['gano_plata'] }, { text: "Rechazar con asco", impact: "cobarde" }] },

  { id: 'asado_carne', text: "En el asado el dueño te confiesa que la carne es del último inquilino que no pagó. Te invita a más. Tu '{DEFECTO}' te marea.",
    options: [{ text: "Seguir comiendo y elogiar el adobo", impact: "estupido" }, { text: "Vomitar en el parrillero", impact: "cobarde" }, { text: "Llamar a la AFIP en pleno asado", impact: "traicion" }] },

  { id: 'cobrador_apostolico', text: "Un cobrador apostólico viene por la deuda del Banco. Tiene {OBJETO} y la sonrisa torcida. 'Pagás o vamos al riachuelo.'",
    options: [{ text: "Pagar y quedar sin nada", impact: "social", clearFlags: ['debe_mafia'] }, { text: "Matarlo en el palier", impact: "violencia", setFlags: ['mato_a_alguien'] }, { text: "Ofrecer a tu vecino en tu lugar", impact: "traicion" }] },

  { id: 'cumple_15_drogas', text: "En el cumple de 15 de tu sobrina, encontrás que el catering tiene cocaína mezclada con yeso. Tu hermana te pide que cuides la mesa.",
    options: [{ text: "Limpiar todo discretamente", impact: "cobarde" }, { text: "Probar y quedarte enganchado", impact: "estupido", setFlags: ['adicto'] }, { text: "Vender la coca y huir", impact: "traicion", setFlags: ['gano_plata'] }] },

  { id: 'comisaria_droga', text: "El cabo de la 7ma te muestra {OBJETO} secuestrado y te ofrece 50% para que lo revendas. 'Total nadie va a notar.'",
    options: [{ text: "Aceptar la sociedad turbia", impact: "social", setFlags: ['gano_plata', 'extorsionado'] }, { text: "Denunciarlo a Asuntos Internos", impact: "traicion" }, { text: "Robarle todo y huir del país", impact: "traicion", setFlags: ['policia_busca'] }] },

  { id: 'morgue_robo', text: "El de la morgue te ofrece $200 por cadáver para revender órganos en Bolivia. Necesita socio.",
    options: [{ text: "Asociarte sin pensarlo", impact: "social", setFlags: ['gano_plata'] }, { text: "Denunciar todo al diario Crónica", impact: "traicion" }, { text: "Robarle el negocio entero", impact: "traicion", setFlags: ['mato_a_alguien'] }] },

  { id: 'colectivero_robo', text: "El colectivero del 60 te muestra que recauda en negro. Te ofrece 30% si lo cubrís cuando vengan los inspectores.",
    options: [{ text: "Aceptar y cobrar comisión", impact: "social", setFlags: ['gano_plata'] }, { text: "Delatarlo a la empresa", impact: "traicion" }, { text: "Robarle toda la recaudación", impact: "violencia", setFlags: ['policia_busca'] }] },

  { id: 'taxi_pasajero', text: "Sos taxista y un pasajero te dice 'andá al baúl y mirá'. Hay un cuerpo. Te ofrece $20000 por descartarlo.",
    options: [{ text: "Aceptar y tirarlo en Riachuelo", impact: "violencia", setFlags: ['gano_plata', 'mato_a_alguien'] }, { text: "Llamar a la cana inmediatamente", impact: "traicion" }, { text: "Pedirle el doble", impact: "social", setFlags: ['gano_plata'] }] },

  { id: 'lavadero_mafia', text: "Trabajás en el lavadero. El dueño te pide lavar $1M mensualmente con tu nombre. Comisión 8%. Tu '{DEFECTO}' los preocupa.",
    options: [{ text: "Aceptar y enriquecerte", impact: "social", setFlags: ['gano_plata', 'debe_favor_mafia'] }, { text: "Rechazar y renunciar", impact: "cobarde" }, { text: "Robarte la plata vos primero", impact: "traicion", setFlags: ['debe_mafia'] }] },

  { id: 'cura_confesion_2', text: "En el confesionario, el cura te susurra: 'sé que mataste a Cacho'. Vos no mataste a ningún Cacho... ¿o sí?",
    options: [{ text: "Confesar otro crimen al azar", impact: "estupido" }, { text: "Atacarlo a través de la rejilla", impact: "violencia", setFlags: ['mato_a_alguien'] }, { text: "Negarlo y huir", impact: "cobarde", setFlags: ['extorsionado'] }] },

  { id: 'pelea_kiosco', text: "Discutís con el kiosquero por $20 de vuelto. Saca {OBJETO}. Tu habilidad de '{HABILIDAD}' te susurra ideas.",
    options: [{ text: "Tirar el kiosco entero al piso", impact: "violencia" }, { text: "Dejar la plata y huir", impact: "cobarde" }, { text: "Robar la caja registradora", impact: "traicion", setFlags: ['policia_busca', 'gano_plata'] }] },

  { id: 'pelea_panaderia', text: "El panadero te acusa de robarle una factura. Vos no robaste nada (todavía). Toda la cola te mira.",
    options: [{ text: "Confesar y pagar", impact: "cobarde" }, { text: "Romperle el escaparate", impact: "violencia" }, { text: "Acusarlo de tocarte a vos primero", impact: "traicion" }] },

  { id: 'hospital_visita', text: "Visitás a tu abuela en el hospital. Te confiesa que ella mató a tu abuelo en 1976. Te entrega {OBJETO} con manchas marrones.",
    options: [{ text: "Quemar todo y olvidarlo", impact: "cobarde" }, { text: "Denunciarla en su cama", impact: "traicion" }, { text: "Heredar el arma y seguir el legado", impact: "violencia", setFlags: ['mato_a_alguien'] }] },

  { id: 'aborto_yiya', text: "La Yiya, abortista clandestina, te pide ayudar con un caso difícil. Paga $1500. La paciente es menor. Tu '{DEFECTO}' te complica.",
    options: [{ text: "Aceptar y cobrar la plata", impact: "social", setFlags: ['gano_plata', 'lastima_grave'] }, { text: "Avisar a la familia de la chica", impact: "traicion" }, { text: "Denunciar todo a la policía", impact: "cobarde", setFlags: ['policia_busca'] }] },

  { id: 'autostopista_loca', text: "Levantás una autostopista en la ruta. Resulta ser una loca que tiene {OBJETO} en la cartera. Te lo muestra a 100km/h.",
    options: [{ text: "Tirar el auto al precipicio", impact: "violencia" }, { text: "Bajarla en plena ruta", impact: "cobarde" }, { text: "Pedirle número y casarte", impact: "estupido" }] },

  { id: 'campamento_secta', text: "Te invitan a un fin de semana 'espiritual' en {LUGAR}. Llegás y descubrís que es una secta. El líder te elige como sacrificio.",
    options: [{ text: "Aceptar y subir al altar", impact: "estupido" }, { text: "Quemar el campamento entero", impact: "violencia", setFlags: ['mato_a_alguien'] }, { text: "Convencerlos que el sacrificio sea {NPC}", impact: "traicion" }] },

  { id: 'subte_acoso', text: "En el subte una chica te acusa de tocarla. No la tocaste pero vos sos {PROFESION}. Todo el vagón te mira.",
    options: [{ text: "Bajarte en la próxima estación", impact: "cobarde", setFlags: ['extorsionado'] }, { text: "Insultarla en voz alta", impact: "violencia" }, { text: "Confesar otra cosa más grave", impact: "estupido", setFlags: ['policia_busca'] }] },

  { id: 'velorio_tia_violenta', text: "En el velorio de tu tía, su esposo te confiesa que ella lo cagaba con vos según ella le dijo en su lecho de muerte.",
    options: [{ text: "Negarlo todo llorando", impact: "cobarde" }, { text: "Confesar y pedir herencia", impact: "estupido" }, { text: "Pegarle al viudo borracho", impact: "violencia" }] },

  { id: 'denuncia_falsa_2', text: "Te llega una denuncia de violación. Vos no te acordás de la noche en cuestión (estabas en pedo). La denunciante tiene fotos.",
    options: [{ text: "Pagar a un abogado de cuarta", impact: "social" }, { text: "Hacerle una contradenuncia trucha", impact: "traicion" }, { text: "Huir al Chaco", impact: "cobarde", setFlags: ['policia_busca'] }] },

  { id: 'pelea_jubilados', text: "En la cola del PAMI, una jubilada se te cuela. Le decís algo. Saca un cuchillo de la cartera. Tu '{DEFECTO}' no ayuda.",
    options: [{ text: "Quitarle el cuchillo a la fuerza", impact: "violencia", setFlags: ['lastima_grave'] }, { text: "Dejarla pasar tartamudeando", impact: "cobarde" }, { text: "Llamar a su nieto que es del PRO", impact: "estupido" }] },

  { id: 'lotería_ganadora', text: "Te ganaste $50000 en la quiniela. {NPC} te ve cobrar y te sigue. Aparece en {LUGAR_PASADO} con {OBJETO}.",
    options: [{ text: "Compartir la guita", impact: "social", clearFlags: ['gano_plata'] }, { text: "Dispararle primero", impact: "violencia", setFlags: ['mato_a_alguien', 'gano_plata'] }, { text: "Esconder la plata y huir", impact: "cobarde", setFlags: ['gano_plata'] }] },

  { id: 'auto_robado', text: "Comprás un auto barato. La policía te para y te dice que figura como robado en otra provincia. Tu '{DEFECTO}' los hace sospechar más.",
    options: [{ text: "Pagar coima", impact: "social" }, { text: "Salir corriendo del auto", impact: "cobarde", setFlags: ['policia_busca'] }, { text: "Atacar al cana", impact: "violencia", setFlags: ['policia_busca', 'mato_a_alguien'] }] },

  { id: 'novio_jugador', text: "Tu novia te pide $20000 'para su mamá enferma'. Sabés que tiene un amante jugador en Tigre. Tu '{DEFECTO}' te ciega.",
    options: [{ text: "Darle la plata aún sabiendo", impact: "estupido" }, { text: "Cagarla a piñas", impact: "violencia" }, { text: "Aceptar y pedirle algo turbio a cambio", impact: "traicion" }] },

  { id: 'whatsapp_extorsion', text: "Te llega un audio: 'tenemos fotos tuyas con la travesti. $30000 o se las mandamos a tu mujer'.",
    options: [{ text: "Pagar y rezar", impact: "social", setFlags: ['extorsionado'] }, { text: "Mandar a tu mujer las fotos primero", impact: "estupido" }, { text: "Rastrear al extorsionador y matarlo", impact: "violencia", setFlags: ['mato_a_alguien'] }] },

  { id: 'bar_pelea_2', text: "En {LUGAR}, un tipo te empuja queriendo. Vos no querés bardo pero {NPC} te grita 'mostrale, gallina'. Tu '{DEFECTO}' te avergüenza.",
    options: [{ text: "Pegar primero", impact: "violencia" }, { text: "Disculparte y pagarle un fernet", impact: "cobarde" }, { text: "Sacarle la billetera mientras te empuja", impact: "traicion" }] },

  { id: 'medico_corrupto', text: "El médico te dice 'tenés cáncer'. Después agrega: 'pero por $5000 te lo cambio por un resfrío en el papel'.",
    options: [{ text: "Pagar la coima por las dudas", impact: "social" }, { text: "Denunciarlo a la fiscalía", impact: "traicion" }, { text: "Pegarle ahí mismo", impact: "violencia" }] },

  { id: 'paquete_misterioso', text: "Llega a tu casa un paquete sin remitente. Adentro hay {OBJETO} y una nota: 'usalo, sabés con quién'. Tu '{DEFECTO}' te hace dudar.",
    options: [{ text: "Usar el objeto como dice", impact: "violencia", setFlags: ['mato_a_alguien'] }, { text: "Quemar todo en el baño", impact: "cobarde" }, { text: "Vendérselo a {NPC}", impact: "social", setFlags: ['gano_plata'] }] },

  { id: 'tia_loca_revelacion', text: "Tu tía con alzhéimer te confiesa que tu padre no es tu padre. Tu verdadero padre es {NPC}. Vos sos {PROFESION}, él también lo era.",
    options: [{ text: "Buscarlo y reclamarle herencia", impact: "social" }, { text: "Buscarlo y cagarlo a palos", impact: "violencia" }, { text: "Ignorar todo y seguir con tu vida miserable", impact: "cobarde" }] },

  { id: 'pelea_iglesia', text: "En misa, el cura te señala desde el púlpito y te acusa de algo que no entendés bien. Toda la iglesia te mira. {NPC} te susurra que él lo arregló.",
    options: [{ text: "Pararte y gritarle al cura", impact: "violencia" }, { text: "Huir por el costado", impact: "cobarde" }, { text: "Acusar al cura de pedófilo en voz alta", impact: "traicion" }] },

  { id: 'casino_ganador', text: "Ganás $80000 en el casino. El de seguridad te dice 'el dueño quiere conversar antes de que cobres'. Tu '{DEFECTO}' los pone nerviosos.",
    options: [{ text: "Aceptar la 'conversación'", impact: "estupido", setFlags: ['lastima_grave'] }, { text: "Pedir el dinero y huir", impact: "cobarde", setFlags: ['debe_mafia'] }, { text: "Llamar a tu primo el sicario", impact: "violencia" }] },

  { id: 'aborto_propio', text: "Tu novia se está haciendo un aborto en {LUGAR}. Te llama porque sangra mucho. La 'doctora' es {NPC}, una rara.",
    options: [{ text: "Llevarla al hospital arriesgándote", impact: "social" }, { text: "Quedarte afuera fumando", impact: "cobarde" }, { text: "Cobrarle a su familia por ayudarla", impact: "traicion" }] },

  { id: 'cura_pedofilo_descubierto', text: "Descubrís fotos del cura con menores en el sótano de la parroquia. Tu '{DEFECTO}' te paraliza.",
    options: [{ text: "Llevar las fotos a la policía", impact: "traicion" }, { text: "Chantajear al cura por $50000", impact: "traicion", setFlags: ['gano_plata', 'extorsionado'] }, { text: "Matarlo y quemar las pruebas", impact: "violencia", setFlags: ['mato_a_alguien'] }] },

  { id: 'pelea_calle_familia', text: "En la calle ves a {NPC} pegándole a una mujer. Ella te mira pidiendo ayuda. Tu '{DEFECTO}' te complica reaccionar.",
    options: [{ text: "Intervenir y partirle la cara", impact: "violencia" }, { text: "Mirar para otro lado", impact: "cobarde" }, { text: "Sacar el celular y filmar para Tiktok", impact: "estupido" }] },

  { id: 'nazi_jubilado', text: "Un viejo del barrio te confiesa que era oficial SS escondido. Te muestra fotos. Te pide ayuda para irse del país. Paga $10000.",
    options: [{ text: "Ayudarlo por la guita", impact: "social", setFlags: ['gano_plata'] }, { text: "Entregárselo al Mossad", impact: "traicion" }, { text: "Matarlo en venganza histórica", impact: "violencia", setFlags: ['mato_a_alguien'] }] },

  { id: 'embarazo_no_deseado', text: "Tu hija de 14 te dice que está embarazada de tu vecino de 50. Tu '{DEFECTO}' te impide articular.",
    options: [{ text: "Matar al vecino", impact: "violencia", setFlags: ['mato_a_alguien', 'policia_busca'] }, { text: "Aceptar y casarla con él", impact: "estupido" }, { text: "Llevarla al aborto clandestino", impact: "social" }] },

  { id: 'familia_estafa', text: "Tu hermano armó una estafa piramidal y te ofrece sumarte. 'Garpa el doble por mes', te jura. Tu '{HABILIDAD}' aplica perfecto.",
    options: [{ text: "Sumarte y ganar guita", impact: "traicion", setFlags: ['gano_plata', 'debe_mafia'] }, { text: "Denunciarlo a la AFIP", impact: "traicion" }, { text: "Estafarlo a él primero", impact: "traicion", setFlags: ['gano_plata'] }] },

  { id: 'velorio_robo_anillo', text: "En el velorio le ves el anillo de oro al muerto. Tu '{DEFECTO}' te impide ser discreto. {NPC} también lo mira.",
    options: [{ text: "Sacarle el anillo cuando nadie mira", impact: "traicion", setFlags: ['gano_plata'] }, { text: "Avisarle a la viuda", impact: "cobarde" }, { text: "Cortarle el dedo entero", impact: "violencia", setFlags: ['mato_a_alguien'] }] },

  { id: 'inundacion_villa', text: "Hay inundación en la villa. {NPC} te pide ayudar a una familia atrapada. Tu '{DEFECTO}' lo hace difícil.",
    options: [{ text: "Arriesgar la vida ayudando", impact: "social", setFlags: ['lastima_grave'] }, { text: "Mirar desde lejos en silencio", impact: "cobarde" }, { text: "Robar las casas vacías", impact: "traicion", setFlags: ['gano_plata'] }] },

  { id: 'piquetero_corrupto', text: "Te ofrecen $500 por día para ir a piquetear. {NPC} te dice que en realidad le venden la lista al gobierno y vos cobrás dos veces.",
    options: [{ text: "Sumarte al doble cobro", impact: "social", setFlags: ['gano_plata'] }, { text: "Ir solo por convicción", impact: "estupido" }, { text: "Denunciar el doble cobro al diario", impact: "traicion" }] },

  { id: 'narcotraficante_padre', text: "Tu padre te llama desde Bolivia. Es narco hace 20 años. Quiere que lo sucedas. Te paga el viaje. Tu '{DEFECTO}' lo divierte.",
    options: [{ text: "Aceptar y mudarte", impact: "social", setFlags: ['gano_plata', 'mato_a_alguien'] }, { text: "Delatarlo a Gendarmería", impact: "traicion" }, { text: "Aceptar y traicionarlo en Bolivia", impact: "traicion", setFlags: ['gano_plata'] }] },

  { id: 'maestra_pedofilia', text: "Una maestra te confiesa que tiene relaciones con un alumno. Te pide cómplice porque tu '{DEFECTO}' la convence que sos comprensivo.",
    options: [{ text: "Denunciarla inmediatamente", impact: "traicion" }, { text: "Chantajearla con eso", impact: "traicion", setFlags: ['gano_plata', 'extorsionado'] }, { text: "Aceptar ser cómplice", impact: "estupido", setFlags: ['policia_busca'] }] },

  { id: 'apuesta_perro', text: "{NPC} te invita a peleas clandestinas de perros. Te muestra cómo arreglar las peleas con drogas. Comisión 40%.",
    options: [{ text: "Sumarte al negocio bestial", impact: "social", setFlags: ['gano_plata'] }, { text: "Denunciar a protección animal", impact: "traicion" }, { text: "Liberar a todos los perros", impact: "estupido", setFlags: ['lastima_grave'] }] },

  { id: 'falsificador_dni', text: "Un boliviano te ofrece DNI trucho para venderlos. Tu '{HABILIDAD}' encaja perfecto. Inversión: $5000.",
    options: [{ text: "Invertir y empezar el negocio", impact: "social", setFlags: ['gano_plata', 'policia_busca'] }, { text: "Robarle la imprenta", impact: "traicion" }, { text: "Denunciarlo a Migraciones", impact: "traicion" }] },

  { id: 'cura_villero_offer', text: "El cura villero te ofrece refugio si lo ayudás con 'gestiones'. Una de las gestiones es esconder {OBJETO}.",
    options: [{ text: "Aceptar el refugio dudoso", impact: "social", setFlags: ['debe_favor_mafia'] }, { text: "Denunciar al obispado", impact: "traicion" }, { text: "Quedarte el objeto y huir", impact: "traicion", setFlags: ['gano_plata', 'mato_a_alguien'] }] },

  { id: 'examen_universidad', text: "Vas a rendir un final. {NPC} te ofrece la prueba por $3000. Tu '{DEFECTO}' te haría aprobar con respuestas escritas.",
    options: [{ text: "Comprar la prueba", impact: "social" }, { text: "Rendir limpio y reprobar", impact: "cobarde" }, { text: "Acostarte con el profesor", impact: "estupido" }] },

  { id: 'pelea_panchero_2', text: "El panchero te entrega el pancho con un dedo humano adentro. Te jura que es plástico. Lo morder. Era hueso. Tu '{DEFECTO}' lo divierte.",
    options: [{ text: "Comer todo igual", impact: "estupido", setFlags: ['lastima_grave'] }, { text: "Vomitar sobre la parrilla", impact: "cobarde" }, { text: "Denunciar a bromatología y a la AFIP", impact: "traicion" }] },

  { id: 'tio_violento', text: "Tu tío golpeador te encara en {LUGAR}. Está borracho. Quiere pelearte 'como hombres'. Tu '{DEFECTO}' lo enfurece más.",
    options: [{ text: "Aceptar la pelea", impact: "violencia", setFlags: ['lastima_grave'] }, { text: "Huir aunque te llamen gallina", impact: "cobarde" }, { text: "Sumarte con su esposa contra él", impact: "traicion" }] },

  { id: 'cumple_propio_2', text: "Es tu cumpleaños. {NPC} te trae una torta. Adentro hay {OBJETO}. Te dice 'sorpresa, pibe'. Tu '{DEFECTO}' lo confunde.",
    options: [{ text: "Comer la torta sin preguntar", impact: "estupido" }, { text: "Tirarla por la ventana", impact: "cobarde" }, { text: "Pedirle explicaciones con un bate", impact: "violencia" }] },

  { id: 'jardín_infante', text: "Trabajás de jardinero en un jardín de infantes. Una maestra te acusa de mirar raro a los nenes. Tu '{DEFECTO}' la complicó.",
    options: [{ text: "Renunciar y huir del barrio", impact: "cobarde", setFlags: ['extorsionado'] }, { text: "Denunciarla por difamación", impact: "social" }, { text: "Confesar algo peor para callarla", impact: "estupido", setFlags: ['policia_busca'] }] },

  { id: 'colectivo_robo', text: "Subís al bondi y dos pibes lo asaltan. Te apuntan con {OBJETO}. {NPC} grita 'matalos, sos {PROFESION}'.",
    options: [{ text: "Enfrentarlos como dice {NPC}", impact: "violencia", setFlags: ['lastima_grave'] }, { text: "Entregar la billetera llorando", impact: "cobarde" }, { text: "Sumarte al robo", impact: "traicion", setFlags: ['gano_plata', 'policia_busca'] }] },

  { id: 'vecino_paranoico', text: "Tu vecino te dice que escucha gemidos en tu casa. Vos vivís solo. Tu '{DEFECTO}' lo asusta más.",
    options: [{ text: "Confesar que son tus gritos", impact: "estupido" }, { text: "Acusarlo de espiar", impact: "violencia" }, { text: "Invitarlo a entrar y mostrarle", impact: "estupido", setFlags: ['mato_a_alguien'] }] },

  { id: 'pension_pelea', text: "En la pensión, un peruano te roba la comida del freezer. Tu '{DEFECTO}' no impresiona. Toda la pensión mira.",
    options: [{ text: "Apuñalarlo con cuchillo de la cocina", impact: "violencia", setFlags: ['mato_a_alguien'] }, { text: "Quejarte con el dueño", impact: "cobarde" }, { text: "Cagarte en su olla en venganza", impact: "estupido" }] },

  { id: 'sicario_pacto', text: "{NPC}, sicario reconocido, te ofrece pacto: 'vos matás a mi suegra y yo te debo un favor'.",
    options: [{ text: "Aceptar el pacto", impact: "violencia", setFlags: ['mato_a_alguien', 'debe_favor_mafia'] }, { text: "Rechazar con educación", impact: "cobarde", setFlags: ['extorsionado'] }, { text: "Matar al sicario primero", impact: "violencia", setFlags: ['mato_a_alguien', 'policia_busca'] }] },

  { id: 'corredor_inmobiliario', text: "Un corredor te ofrece comprar un departamento embargado a 30% de su valor. La trampa: tenés que desalojar al inquilino tú mismo.",
    options: [{ text: "Comprar y desalojar a la fuerza", impact: "violencia", setFlags: ['gano_plata', 'lastima_grave'] }, { text: "Rechazar y avisar al inquilino", impact: "cobarde" }, { text: "Comprar y revender sin desalojar", impact: "traicion", setFlags: ['gano_plata'] }] },

  { id: 'bingo_jubiladas', text: "En el bingo de Caballito, descubrís que las jubiladas hacen trampa con cartones marcados. Te quieren reclutar.",
    options: [{ text: "Sumarte al fraude", impact: "social", setFlags: ['gano_plata'] }, { text: "Delatarlas al organizador", impact: "traicion" }, { text: "Robarles los cartones marcados", impact: "traicion" }] },

  { id: 'pelea_panadería_2', text: "El panadero te debe $3000. Te lo niega delante de la cola. Tu '{DEFECTO}' lo hace mentir más fácil.",
    options: [{ text: "Romperle la vidriera", impact: "violencia" }, { text: "Aceptar la deuda perdida", impact: "cobarde" }, { text: "Robarle facturas por $3000", impact: "traicion" }] },

  { id: 'iglesia_bautizmo', text: "Te invitan a ser padrino de un bebé. Llegás al bautizmo y descubrís que el bebé es tuyo y nadie lo sabe. Tu '{DEFECTO}' lo confirma.",
    options: [{ text: "Confesar en plena iglesia", impact: "estupido" }, { text: "Aceptar el padrinazgo y callarte", impact: "cobarde" }, { text: "Robar al bebé y huir al Chaco", impact: "traicion", setFlags: ['policia_busca'] }] },

  { id: 'fiesta_droga', text: "En una fiesta {NPC} te pasa {OBJETO} y te dice 'es legal en Holanda'. Tu '{DEFECTO}' te incentiva a probarla.",
    options: [{ text: "Probar todo de una", impact: "estupido", setFlags: ['adicto', 'lastima_grave'] }, { text: "Decir que no y tomar agua", impact: "cobarde" }, { text: "Vender la droga a los otros", impact: "traicion", setFlags: ['gano_plata'] }] },

  { id: 'cura_villero_donacion', text: "El cura villero te pide donar el aguinaldo entero para 'los pobres'. Sabés que se lo guarda él. Tu '{DEFECTO}' te enternece igual.",
    options: [{ text: "Donar todo igual", impact: "estupido" }, { text: "Acusarlo de ladrón", impact: "violencia" }, { text: "Robarle la caja después de misa", impact: "traicion", setFlags: ['gano_plata'] }] },

  { id: 'cumpleaños_familia', text: "Tu sobrino festeja sus 18. Te encarga llevar el alcohol. Olvidás todo. Te confiesan que él vende droga en el colegio. Tu '{DEFECTO}' los preocupa.",
    options: [{ text: "Aceptarlo y sumarte al delivery", impact: "social", setFlags: ['gano_plata'] }, { text: "Avisar a los padres", impact: "traicion" }, { text: "Robarle el stock", impact: "traicion", setFlags: ['gano_plata'] }] },

  { id: 'cinco_minutos_fama', text: "Cronista TV te ofrece $2000 por aparecer 5 minutos contando algo turbio. {NPC} te sugiere inventar una violación.",
    options: [{ text: "Inventar la violación en vivo", impact: "estupido", setFlags: ['policia_busca'] }, { text: "Contar algo real y peor", impact: "estupido", setFlags: ['policia_busca'] }, { text: "Negarte y huir del set", impact: "cobarde" }] },

  { id: 'amigo_traidor', text: "Tu mejor amigo te dice que se está acostando con tu mujer. Te lo dice para 'que estés tranquilo, hermano'. Tu '{DEFECTO}' te paraliza.",
    options: [{ text: "Agradecerle y romperle la cara", impact: "violencia" }, { text: "Confesar que vos estás con su mujer también", impact: "traicion" }, { text: "Suicidarte en su patio", impact: "estupido" }] },

  { id: 'kioskera_amante', text: "La kioskera de la esquina te invita a pasar al fondo. Su marido sale en 10 minutos del laburo. Tu '{DEFECTO}' la calienta.",
    options: [{ text: "Aceptar el riesgo", impact: "estupido" }, { text: "Decirle que en otro momento", impact: "cobarde" }, { text: "Filmar todo para chantajearla", impact: "traicion", setFlags: ['gano_plata', 'extorsionado'] }] },

  { id: 'vecino_paco', text: "Tu vecino fuma paco todo el día. Hoy te tira la puerta abajo pidiendo guita. Tiene {OBJETO} en la mano.",
    options: [{ text: "Pegarle un escopetazo", impact: "violencia", setFlags: ['mato_a_alguien'] }, { text: "Darle $200 y rezar", impact: "cobarde" }, { text: "Sumarte al consumo", impact: "estupido", setFlags: ['adicto'] }] },

  { id: 'jubilado_bici', text: "Un jubilado te quiere vender una bici. Sabés que la robó. Tu '{DEFECTO}' los hace negociar mejor.",
    options: [{ text: "Comprarla a precio robado", impact: "social" }, { text: "Avisar al dueño original", impact: "traicion" }, { text: "Robársela al jubilado", impact: "traicion" }] },

  { id: 'pelea_chofer', text: "El chofer del Uber te lleva por una zona rara. Tiene {OBJETO} en el asiento del acompañante. Tu '{DEFECTO}' lo divierte.",
    options: [{ text: "Saltar del auto en movimiento", impact: "cobarde", setFlags: ['lastima_grave'] }, { text: "Atacarlo y robar el auto", impact: "violencia", setFlags: ['policia_busca'] }, { text: "Preguntarle qué onda el objeto", impact: "estupido" }] },

  { id: 'morgue_visita', text: "Vas a identificar un cuerpo en la morgue. El encargado te dice 'es tu hermano, pero parece que vos también deberías estar acá'. Te mira raro.",
    options: [{ text: "Aceptar y dejarse identificar", impact: "estupido" }, { text: "Salir corriendo", impact: "cobarde" }, { text: "Sobornarlo para cambiar el cuerpo", impact: "traicion", setFlags: ['gano_plata'] }] },

  { id: 'auto_velorio', text: "Vas al velorio del Polaco en {LUGAR}. La viuda te ofrece sexo en el baño. 'Era lo último que él hubiera querido', te jura.",
    options: [{ text: "Aceptar en pleno velorio", impact: "estupido" }, { text: "Negarse con asco", impact: "cobarde" }, { text: "Aceptar y robar el rolex al muerto", impact: "traicion", setFlags: ['gano_plata'] }] },

  { id: 'paco_secundario', text: "Tu hijo de 12 viene de la escuela con paco encima. Te dice que lo encontró. Tu '{DEFECTO}' te impide gritarle.",
    options: [{ text: "Quemar el paco delante de él", impact: "cobarde" }, { text: "Cagarlo a piñas", impact: "violencia" }, { text: "Quedarte el paco vos", impact: "traicion", setFlags: ['adicto'] }] },

  { id: 'kiosko_apuesta', text: "El kiosquero te apuesta $5000 a que no podés comerte 20 panchos seguidos. Tu '{DEFECTO}' lo hace dudar pero acepta.",
    options: [{ text: "Aceptar la apuesta", impact: "estupido", setFlags: ['lastima_grave'] }, { text: "Negarte y reírte", impact: "cobarde" }, { text: "Apostar el doble", impact: "estupido" }] },

  { id: 'pelea_supermercado', text: "En el chino, una vieja te empuja para llegar al pollo. Te cae el changuito encima. Tu '{DEFECTO}' la incentiva a reírse.",
    options: [{ text: "Aplastarla con el changuito", impact: "violencia", setFlags: ['mato_a_alguien'] }, { text: "Pedirle perdón llorando", impact: "cobarde" }, { text: "Robarle la cartera mientras gana", impact: "traicion" }] },

  { id: 'narcoperuano_oferta', text: "Un narcoperuano te ofrece llevar paquete a Pompeya por $3000. Sin preguntas. Tu '{DEFECTO}' lo divierte.",
    options: [{ text: "Aceptar la mula", impact: "social", setFlags: ['gano_plata', 'debe_favor_mafia'] }, { text: "Negarse y huir", impact: "cobarde" }, { text: "Aceptar y robar el paquete", impact: "traicion", setFlags: ['debe_mafia', 'gano_plata'] }] },

  { id: 'cuñada_avance', text: "Tu cuñada te encara en plena cena: 'siempre me gustaste'. Tu hermano está en el baño. Tu '{DEFECTO}' la calienta.",
    options: [{ text: "Aceptar en el baño contiguo", impact: "estupido" }, { text: "Negarse incomodísimo", impact: "cobarde" }, { text: "Contarle a tu hermano para ver el bardo", impact: "traicion" }] },

  { id: 'gato_robado', text: "Encontrás un gato perdido con collar de Cartier. Vale $50000. {NPC} te ve y dice 'venimos a mitades'.",
    options: [{ text: "Compartir la guita", impact: "social", setFlags: ['gano_plata'] }, { text: "Quedarte con todo y mentirle", impact: "traicion", setFlags: ['gano_plata'] }, { text: "Devolverlo al dueño", impact: "cobarde" }] },

  { id: 'evento_estampida', text: "En {LUGAR} hay una estampida. Una nena de 5 años se cae. {NPC} la ve. Tu '{DEFECTO}' te hace lento.",
    options: [{ text: "Salvarla arriesgando la vida", impact: "social", setFlags: ['lastima_grave'] }, { text: "Pisarla para escapar más rápido", impact: "violencia", setFlags: ['mato_a_alguien'] }, { text: "Filmarla muriendo para TikTok", impact: "estupido" }] },

  { id: 'pelea_taxi_2', text: "El taxista te quiere cobrar el doble por 'desvío'. Tenés {OBJETO} en la mochila. Tu '{DEFECTO}' lo divierte.",
    options: [{ text: "Pagar y bajarte llorando", impact: "cobarde" }, { text: "Amenazarlo con el objeto", impact: "violencia" }, { text: "Bajarte sin pagar y correr", impact: "traicion" }] },

  { id: 'aniversario_propio', text: "Es tu aniversario de bodas. Tu mujer te confiesa que el hijo no es tuyo. Es del Polaco. Estás en {LUGAR_PASADO}.",
    options: [{ text: "Pedir el divorcio en plena cena", impact: "cobarde" }, { text: "Matar al Polaco", impact: "violencia", setFlags: ['mato_a_alguien'] }, { text: "Aceptar y vivir el verso", impact: "estupido" }] },

  { id: 'borda_visita_pariente', text: "Vas a visitar a tu hermano internado en el Borda. Te confiesa que mató a tu mamá en 1998 y nadie sabe. Tu '{DEFECTO}' te paraliza.",
    options: [{ text: "Denunciarlo en la guardia", impact: "traicion" }, { text: "Matarlo en la cama", impact: "violencia", setFlags: ['mato_a_alguien'] }, { text: "Pedirle más detalles", impact: "estupido" }] },

  { id: 'pelea_vecino_perro', text: "Tu vecino dejó a su perro encadenado al sol 3 días. El perro está casi muerto. Tu '{DEFECTO}' te detiene.",
    options: [{ text: "Liberar al perro y huir", impact: "social" }, { text: "Avisar a la policía", impact: "cobarde" }, { text: "Matar al vecino con su propia cadena", impact: "violencia", setFlags: ['mato_a_alguien'] }] },

  { id: 'mafia_paso', text: "Mientras caminás por {LUGAR_PASADO}, dos mafiosos te confunden con un soplón. Sacan {OBJETO}. Tu '{DEFECTO}' los confunde más.",
    options: [{ text: "Confesar identidad llorando", impact: "cobarde" }, { text: "Atacarlos primero", impact: "violencia", setFlags: ['lastima_grave'] }, { text: "Ofrecerles delatar a otro soplón", impact: "traicion" }] },

  { id: 'asado_clandestino', text: "En un asado clandestino te ofrecen probar carne 'exclusiva'. Es humana. Tu '{DEFECTO}' los divierte. Todos te miran.",
    options: [{ text: "Probarla y disimular", impact: "estupido" }, { text: "Vomitar y huir corriendo", impact: "cobarde" }, { text: "Repetir y pedir receta", impact: "estupido", setFlags: ['adicto'] }] },

  { id: 'lavandina_industrial', text: "Tenés que limpiar la sangre del piso de {LUGAR_PASADO}. {NPC} te trae lavandina industrial. Tu '{DEFECTO}' te complica el trabajo.",
    options: [{ text: "Limpiar todo sin preguntar", impact: "social", setFlags: ['debe_favor_mafia'] }, { text: "Negarse y huir del lugar", impact: "cobarde" }, { text: "Cobrar el triple por el silencio", impact: "traicion", setFlags: ['gano_plata', 'extorsionado'] }] },

  { id: 'iglesia_lluvia', text: "Te refugiás de la lluvia en una iglesia mormona. Te quieren reclutar. Te ofrecen casa, mujer y trabajo gratis. Tu '{DEFECTO}' los convence.",
    options: [{ text: "Aceptar y mudarte a Utah", impact: "estupido" }, { text: "Robar la limosna y huir", impact: "traicion", setFlags: ['gano_plata'] }, { text: "Convencerlos de que sos enviado divino", impact: "estupido", setFlags: ['gano_plata'] }] },

  { id: 'sobrina_dinero', text: "Tu sobrina de 19 te pide $20000 para 'estudiar'. Sabés que es para implantes mamarios. Tu '{DEFECTO}' te impide negociar.",
    options: [{ text: "Darle todo sin preguntar", impact: "estupido" }, { text: "Negarse y delatarla a sus padres", impact: "traicion" }, { text: "Ofrecerte a 'aprobar' las tetas vos primero", impact: "estupido" }] },

  { id: 'comprar_dni', text: "Comprás DNI trucho a $5000. Resulta ser de un narcotraficante muerto. Empezás a recibir mensajes amenazantes. Tu '{DEFECTO}' los delata.",
    options: [{ text: "Aceptar la nueva identidad", impact: "estupido", setFlags: ['debe_mafia', 'policia_busca'] }, { text: "Reportar el DNI como robado", impact: "cobarde" }, { text: "Asumir el rol del narco muerto", impact: "estupido", setFlags: ['gano_plata', 'debe_mafia'] }] },

  { id: 'pelea_quiniela', text: "El quinielero te niega un premio de $40000. Asegura que escribiste mal el número. Tu '{DEFECTO}' lo confunde.",
    options: [{ text: "Pegarle con todo", impact: "violencia", setFlags: ['lastima_grave'] }, { text: "Aceptar y volver al kiosco mañana", impact: "cobarde" }, { text: "Denunciarlo al cartel quiniela", impact: "traicion" }] },

  { id: 'plaza_pibe_chorro', text: "En la plaza, un pibe de 13 te apunta con {OBJETO} pidiéndote el celular. Sus amigos miran. Tu '{DEFECTO}' lo divierte.",
    options: [{ text: "Entregar el celular llorando", impact: "cobarde" }, { text: "Atacarlo brutalmente", impact: "violencia", setFlags: ['mato_a_alguien', 'policia_busca'] }, { text: "Ofrecerle trabajo de delivery", impact: "estupido" }] },

  { id: 'casa_okupa', text: "Tu prima okupa una casa en San Telmo. Te pide ayudar a sostener la ocupación. El dueño viene con escopeta. Tu '{DEFECTO}' lo complica.",
    options: [{ text: "Resistir hasta el final", impact: "violencia", setFlags: ['lastima_grave'] }, { text: "Huir por la ventana", impact: "cobarde" }, { text: "Negociar venderle la casa al precio que se la sacaste", impact: "social", setFlags: ['gano_plata'] }] },

  { id: 'cura_terapia', text: "Vas a confesarte con el psicólogo del barrio (no es psicólogo). Te dice 'por $1000 te receto pastillas truchas'. Tu '{DEFECTO}' lo entusiasma.",
    options: [{ text: "Comprar las pastillas", impact: "social", setFlags: ['adicto'] }, { text: "Denunciarlo al Ministerio", impact: "traicion" }, { text: "Robarle el recetario", impact: "traicion", setFlags: ['gano_plata'] }] },

  { id: 'banco_robo_planeado', text: "{NPC} te invita a robar un banco. Tiene el plan armado. Necesitan a alguien con tu '{HABILIDAD}'. Reparten 25% si vivís.",
    options: [{ text: "Aceptar el atraco", impact: "violencia", setFlags: ['gano_plata', 'policia_busca'] }, { text: "Rechazar y avisar a la policía", impact: "traicion" }, { text: "Aceptar y traicionar al equipo", impact: "traicion", setFlags: ['gano_plata', 'mato_a_alguien'] }] }

];

/* === CONTINUATION TEMPLATES ===
 * Se disparan si el personaje tiene flags específicas.
 * Mantienen continuidad: "después de lo que hizo, ahora pasa esto". */

const CONTINUATION_TEMPLATES = [

  {
    id: 'cont_policia_persigue',
    requires: ['policia_busca'],
    text: "Tres patrulleros doblan la esquina con sirena. Es por lo del {OBJETO_PASADO}. {NOMBRE} todavía tiene la mancha en la ropa.",
    options: [
      { text: "Tirarse en la zanja y rezar", impact: "cobarde" },
      { text: "Pegar primero al cana más cercano", impact: "violencia", setFlags: ['mato_a_alguien'] },
      { text: "Entregarse llorando como bebé", impact: "social", clearFlags: ['policia_busca'] }
    ]
  },

  {
    id: 'cont_mafia_cobra',
    requires: ['debe_mafia'],
    text: "{NPC_PASADO} aparece en {LUGAR_PASADO} con dos tipos más. 'Vine a cobrar', te dice. Te ven la cara y se ríen.",
    options: [
      { text: "Pagar con lo último que tenés", impact: "social", clearFlags: ['debe_mafia'] },
      { text: "Ofrecer un favor sucio en lugar de plata", impact: "social", setFlags: ['debe_favor_mafia'] },
      { text: "Atacar con lo que tengas a mano", impact: "violencia" }
    ]
  },

  {
    id: 'cont_cuerpo_aparece',
    requires: ['mato_a_alguien'],
    text: "En el noticiero aparece la noticia. Encontraron el cuerpo en {LUGAR_PASADO}. {NPC_PASADO} sospecha de vos y te llama.",
    options: [
      { text: "Negarlo todo con calma", impact: "social" },
      { text: "Matar también a {NPC_PASADO}", impact: "violencia", setFlags: ['policia_busca'] },
      { text: "Confesar y suplicar silencio", impact: "cobarde", setFlags: ['extorsionado'] }
    ]
  },

  {
    id: 'cont_extorsion_continua',
    requires: ['extorsionado'],
    text: "{NPC_PASADO} te escribe de nuevo: 'esta semana son $5000 más, o canto'. Tu '{DEFECTO}' te impide negociar.",
    options: [
      { text: "Pagar otra vez", impact: "social" },
      { text: "Hacerlo desaparecer", impact: "violencia", clearFlags: ['extorsionado'], setFlags: ['mato_a_alguien'] },
      { text: "Adelantarte y confesar a la cana", impact: "cobarde", clearFlags: ['extorsionado'], setFlags: ['policia_busca'] }
    ]
  },

  {
    id: 'cont_favor_mafia',
    requires: ['debe_favor_mafia'],
    text: "El favor llegó. Te citan en {LUGAR_PASADO}. Tenés que llevar {OBJETO} a una dirección. Si fallás, pagás con un dedo.",
    options: [
      { text: "Hacer el delivery sin abrir el paquete", impact: "social", clearFlags: ['debe_favor_mafia'] },
      { text: "Abrir el paquete por curiosidad", impact: "estupido" },
      { text: "Vender el paquete por tu cuenta", impact: "traicion", setFlags: ['debe_mafia'] }
    ]
  },

  {
    id: 'cont_dinero_extra',
    requires: ['gano_plata'],
    text: "Con la guita que conseguiste, {NPC} se entera y aparece pidiéndote 'un préstamo'. Tu '{DEFECTO}' lo divierte. Te recuerda que sabe dónde vivís.",
    options: [
      { text: "Darle parte y rezar", impact: "social", clearFlags: ['gano_plata'] },
      { text: "Negarlo todo, no tenés un peso", impact: "cobarde" },
      { text: "Mandarlo al carajo con violencia", impact: "violencia" }
    ]
  },

  {
    id: 'cont_herida_infecta',
    requires: ['lastima_grave'],
    text: "La herida que te dejaron en {LUGAR_PASADO} se infectó. Te late con fiebre. Tu '{DEFECTO}' empeora el cuadro.",
    options: [
      { text: "Ir al PAMI sin obra social", impact: "cobarde", clearFlags: ['lastima_grave'] },
      { text: "Curarte con lavandina y rezar", impact: "estupido" },
      { text: "Robar antibióticos de una farmacia", impact: "violencia", setFlags: ['policia_busca'] }
    ]
  },

  {
    id: 'cont_culpa_traicion',
    requires: ['traiciono'],
    text: "{NPC_PASADO} se enteró de tu traición. Te encuentra en {LUGAR_PASADO} y trae compañía. No vino a charlar.",
    options: [
      { text: "Pedir perdón de rodillas", impact: "cobarde", clearFlags: ['traiciono'] },
      { text: "Matarlo primero, justificarlo después", impact: "violencia", setFlags: ['mato_a_alguien'] },
      { text: "Traicionarlo otra vez con un giro", impact: "traicion" }
    ]
  },

  {
    id: 'cont_pesadilla_trauma',
    requires: ['lastima_grave', 'mato_a_alguien'],
    text: "{NOMBRE} no puede dormir. Las pesadillas del muerto se repiten. Tu '{DEFECTO}' las hace más vívidas. Necesitás algo para tapar la cabeza.",
    options: [
      { text: "Tomar todas las pastillas que encuentres", impact: "estupido" },
      { text: "Salir a buscar paco al barrio", impact: "social", setFlags: ['adicto'] },
      { text: "Pegarte un tiro y terminar", impact: "violencia" }
    ]
  },

  {
    id: 'cont_addicion_empeora',
    requires: ['adicto'],
    text: "Sin la dosis, {NOMBRE} convulsiona en {LUGAR_PASADO}. {NPC} se ríe y te ofrece más, pero esta vez al doble de precio.",
    options: [
      { text: "Aceptar y endeudarte", impact: "social", setFlags: ['debe_mafia'] },
      { text: "Robarle el paco y huir", impact: "violencia", setFlags: ['policia_busca'] },
      { text: "Aguantar el síndrome de abstinencia", impact: "cobarde" }
    ]
  }
];

/* === GENERATOR === */

const recentScenarios = [];

function nextScenario(char, sceneCount = 0) {
  const ctx = char.storyContext;

  // -1) Seasonal event chance (highest priority if matches)
  const seasonalTemplate = Seasonal.maybeSeasonalScenario();
  if (seasonalTemplate && !recentScenarios.includes(seasonalTemplate.id)) {
    Seasonal.markSeen();
    recentScenarios.push(seasonalTemplate.id);
    if (recentScenarios.length > 8) recentScenarios.shift();
    return hydrateScenario(seasonalTemplate, char, { isSeasonal: true });
  }

  // 0) Boss scenario chance based on sceneCount
  const bossTemplate = maybeBossScenario(char, sceneCount);
  if (bossTemplate) {
    recentScenarios.push(bossTemplate.id);
    if (recentScenarios.length > 8) recentScenarios.shift();
    return hydrateScenario(bossTemplate, char, { isBoss: true });
  }

  // 1) Si hay flags activas y no usamos continuation recién, 65% chance de continuation
  if (ctx.pendingFlags.length > 0 && Math.random() < 0.65) {
    const continuationCandidates = CONTINUATION_TEMPLATES.filter(t =>
      t.requires.every(req => ctx.pendingFlags.includes(req)) &&
      !recentScenarios.includes(t.id)
    );
    if (continuationCandidates.length > 0) {
      const template = pick(continuationCandidates);
      recentScenarios.push(template.id);
      if (recentScenarios.length > 8) recentScenarios.shift();
      return hydrateScenario(template, char, { isContinuation: true });
    }
  }

  // 2) Si llevamos pocas escenas en el mismo lugar y aún tenemos NPC/lugar, mantenemos
  const keepContext = ctx.currentLugar && ctx.scenesInLugar < 3 && Math.random() < 0.55;

  const available = SCENARIO_TEMPLATES.filter(t => !recentScenarios.includes(t.id));
  const pool = available.length > 0 ? available : SCENARIO_TEMPLATES;
  const template = pick(pool);

  recentScenarios.push(template.id);
  if (recentScenarios.length > 8) recentScenarios.shift();

  return hydrateScenario(template, char, { keepContext });
}

function hydrateScenario(template, char, options = {}) {
  const ctx = char.storyContext;
  const { isContinuation = false, keepContext = false, isBoss = false, isSeasonal = false } = options;

  // Slots persistentes
  let lugar, npc;
  if (isContinuation || keepContext) {
    lugar = ctx.currentLugar || pick(DATA.lugares);
    npc = ctx.currentNPC || pick(DATA.npcs);
  } else {
    lugar = pick(DATA.lugares);
    npc = pick(DATA.npcs);
    ctx.scenesInLugar = 0;
  }
  ctx.currentLugar = lugar;
  ctx.currentNPC = npc;
  ctx.scenesInLugar++;

  const objeto = pick(DATA.objetos);
  ctx.lastObjeto = objeto;

  const slots = {
    '{LUGAR}': lugar,
    '{NPC}': npc,
    '{OBJETO}': objeto,
    '{LUGAR_PASADO}': ctx.currentLugar || lugar,
    '{NPC_PASADO}': ctx.currentNPC || npc,
    '{OBJETO_PASADO}': ctx.lastObjeto || objeto,
    '{DEFECTO}': char.physicalDefects.concat(char.mentalDefects).length > 0
      ? pick(char.physicalDefects.concat(char.mentalDefects))
      : 'algo raro',
    '{HABILIDAD}': char.skills.length > 0 ? pick(char.skills) : 'tropezar',
    '{PROFESION}': char.profession,
    '{NOMBRE}': char.name.split(' ')[0]
  };

  let text = template.text;
  for (const [slot, value] of Object.entries(slots)) {
    text = text.replaceAll(slot, value);
  }

  // Prefix de continuidad
  if (isSeasonal) {
    const badge = Seasonal.getEventBadge();
    text = `🎉 EVENTO ESTACIONAL — ${badge || ''} 🎉\n\n` + text;
  } else if (isBoss) {
    text = '⚠ EVENTO ESPECIAL ⚠\n\n' + text;
  } else if (isContinuation) {
    text = '↪ ' + text;
  } else if (keepContext) {
    const prefixes = [
      'Seguís en el mismo lugar. ',
      'No tuviste tiempo de irte. ',
      'Antes de poder respirar, ',
      'En la misma escena, ',
      'Sin moverte de ahí, '
    ];
    text = pick(prefixes) + text.charAt(0).toLowerCase() + text.slice(1);
  }

  const opts = template.options.map(opt => {
    let optText = opt.text;
    for (const [slot, value] of Object.entries(slots)) {
      optText = optText.replaceAll(slot, value);
    }
    return {
      ...opt,
      text: optText,
      setFlags: opt.setFlags || [],
      clearFlags: opt.clearFlags || []
    };
  });

  return {
    id: template.id,
    text,
    options: opts,
    slots,
    isContinuation,
    keepContext,
    isBoss,
    isSeasonal
  };
}

function resetScenarioHistory() {
  recentScenarios.length = 0;
}

/* === FLAG HELPERS === */

function impactToAutoFlags(impact) {
  // Flags automáticas según tipo de impacto (probabilistic)
  const flags = [];
  if (impact === 'violencia') {
    if (Math.random() < 0.55) flags.push('mato_a_alguien');
    if (Math.random() < 0.45) flags.push('lastima_grave');
    if (Math.random() < 0.3) flags.push('policia_busca');
  }
  if (impact === 'social') {
    if (Math.random() < 0.35) flags.push('debe_mafia');
    if (Math.random() < 0.3) flags.push('gano_plata');
  }
  if (impact === 'traicion') {
    if (Math.random() < 0.55) flags.push('traiciono');
    if (Math.random() < 0.35) flags.push('gano_plata');
  }
  if (impact === 'estupido') {
    if (Math.random() < 0.35) flags.push('lastima_grave');
  }
  if (impact === 'cobarde') {
    if (Math.random() < 0.2) flags.push('extorsionado');
  }
  return flags;
}

function applyFlagChanges(char, option, impact) {
  const ctx = char.storyContext;
  if (!char._flagSetCount) char._flagSetCount = {};

  const trackSet = (f) => {
    char._flagSetCount[f] = (char._flagSetCount[f] || 0) + 1;
    if (!ctx.pendingFlags.includes(f)) ctx.pendingFlags.push(f);
  };

  // Flags explícitos del template
  (option.setFlags || []).forEach(trackSet);
  (option.clearFlags || []).forEach(f => {
    const i = ctx.pendingFlags.indexOf(f);
    if (i !== -1) ctx.pendingFlags.splice(i, 1);
  });
  // Flags automáticas por impacto
  impactToAutoFlags(impact).forEach(trackSet);

  // Cap flags activas (max 4 simultáneas)
  if (ctx.pendingFlags.length > 4) {
    ctx.pendingFlags = ctx.pendingFlags.slice(-4);
  }
}
