// script.js

// Seleciona os elementos do DOM com os quais vamos interagir
const form = document.getElementById('appointment-form'); // Pega o formulário pelo seu ID
const appointmentsList = document.getElementById('appointments-list'); // Pega a lista <ul> pelo seu ID

// Função para renderizar (desenhar) as consultas na tela
const renderAppointments = () => { // Cria uma arrow function chamada renderAppointments
  const appointments = JSON.parse(localStorage.getItem('appointments')) || []; // Pega os itens de 'appointments' no localStorage, converte de JSON para objeto/array. Se não houver nada, usa um array vazio [].
  appointmentsList.innerHTML = ''; // Limpa a lista na tela para evitar duplicatas antes de renderizar novamente.

  appointments.forEach((appointment, index) => { // Itera sobre cada objeto 'appointment' e seu 'index' (posição) dentro do array.
    const li = document.createElement('li'); // Cria um novo elemento HTML <li> em memória.

    // Define o conteúdo HTML do elemento <li> que acabamos de criar.
    li.innerHTML = ` 
      <strong>Paciente: ${appointment.patient}</strong>
      <span>Médico: ${appointment.doctor}</span>
      <span>Data: ${new Date(appointment.date + 'T00:00:00').toLocaleDateString('pt-BR')}</span>
      <span>Especialidade: ${appointment.specialty}</span>
      <button class="pdf-button" data-index="${index}">Gerar PDF</button>
    `; // Usamos template literals para montar o HTML com os dados do agendamento. Corrigimos a data para o fuso horário local.

    appointmentsList.appendChild(li); // Adiciona o novo elemento <li> como filho da lista <ul> na página.
  });
};

// Adiciona um "ouvinte de evento" para o envio do formulário
form.addEventListener('submit', (event) => { // Executa a função quando o evento 'submit' do formulário ocorrer.
  event.preventDefault(); // Impede o comportamento padrão do formulário, que é recarregar a página.

  // Pega os valores dos campos do formulário usando seus IDs
  const patientName = document.getElementById('patient-name').value; // Pega o valor do input 'patient-name'.
  const doctorName = document.getElementById('doctor-name').value; // Pega o valor do input 'doctor-name'.
  const appointmentDate = document.getElementById('appointment-date').value; // Pega o valor do input 'appointment-date'.
  const specialty = document.getElementById('specialty').value; // Pega o valor do select 'specialty'.

  // Cria um objeto para representar a nova consulta
  const newAppointment = { // Define um novo objeto com as informações da consulta.
    patient: patientName, // Chave 'patient' recebe o valor da variável patientName.
    doctor: doctorName, // Chave 'doctor' recebe o valor da variável doctorName.
    date: appointmentDate, // Chave 'date' recebe o valor da variável appointmentDate.
    specialty: specialty, // Chave 'specialty' recebe o valor da variável specialty.
  };

  // Pega as consultas existentes do localStorage ou inicia um array vazio
  const appointments = JSON.parse(localStorage.getItem('appointments')) || []; // Mesma lógica da função renderAppointments.

  appointments.push(newAppointment); // Adiciona a nova consulta ao final do array 'appointments'.

  // Salva o array atualizado de volta no localStorage, convertendo-o para uma string JSON
  localStorage.setItem('appointments', JSON.stringify(appointments)); // Guarda o array no localStorage sob a chave 'appointments', transformando-o em texto JSON.

  form.reset(); // Limpa todos os campos do formulário após o envio.

  renderAppointments(); // Chama a função para redesenhar a lista de consultas na tela, agora com o novo item.
});

// Adiciona um "ouvinte de evento" na lista para capturar cliques nos botões de PDF (Event Delegation)
appointmentsList.addEventListener('click', (event) => { // Executa a função quando um clique ocorre dentro da lista <ul>.
  if (event.target.classList.contains('pdf-button')) { // Verifica se o elemento clicado tem a classe 'pdf-button'.
    const index = event.target.getAttribute('data-index'); // Pega o valor do atributo 'data-index' do botão clicado.
    const appointments = JSON.parse(localStorage.getItem('appointments')) || []; // Busca novamente a lista de agendamentos.
    const appointment = appointments[index]; // Seleciona o agendamento específico usando o índice.

    if (appointment) { // Se o agendamento existir...
      generatePDF(appointment); // Chama a função para gerar o PDF, passando os dados do agendamento.
    }
  }
});

// Função para gerar o PDF de uma consulta específica
const generatePDF = (appointment) => { // Cria uma função que recebe um objeto 'appointment' como argumento.
  const { jsPDF } = window.jspdf; // Importa o construtor jsPDF do objeto global.
  const doc = new jsPDF(); // Cria uma nova instância (um novo documento PDF).

  // Adiciona o conteúdo ao documento PDF
  doc.setFontSize(18); // Define o tamanho da fonte.
  doc.text('Detalhes da Consulta', 14, 22); // Adiciona um título.
  doc.setFontSize(12); // Redefine o tamanho da fonte para o corpo do texto.
  doc.text(`Paciente: ${appointment.patient}`, 14, 32); // Adiciona o nome do paciente.
  doc.text(`Médico: ${appointment.doctor}`, 14, 42); // Adiciona o nome do médico.
  doc.text(`Data: ${new Date(appointment.date + 'T00:00:00').toLocaleDateString('pt-BR')}`, 14, 52); // Adiciona a data formatada.
  doc.text(`Especialidade: ${appointment.specialty}`, 14, 62); // Adiciona a especialidade.

  doc.save(`consulta-${appointment.patient.replace(/\s+/g, '-').toLowerCase()}.pdf`); // Salva o arquivo PDF com um nome dinâmico.
};

// Adiciona um "ouvinte de evento" para quando o conteúdo do DOM estiver totalmente carregado
document.addEventListener('DOMContentLoaded', renderAppointments); // Garante que a função renderAppointments() seja chamada assim que a página carregar, exibindo as consultas já salvas.
