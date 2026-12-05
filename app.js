import { db } from "./firebase.js";
import {
  collection, addDoc, getDocs, query, orderBy, serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const formulario = document.getElementById("formulario");
const aviso = document.getElementById("aviso");
const lista = document.getElementById("lista");

// ---------- LER os dados do banco ----------
async function carregarMensagens() {
  lista.innerHTML = ""; // limpa a lista antes de preencher

  const consulta = query(
    collection(db, "mensagens"),
    orderBy("criadoEm", "desc") // mais recentes primeiro
  );

  const resultado = await getDocs(consulta);

  resultado.forEach((documento) => {
    const dados = documento.data();
    const item = document.createElement("li");
    item.textContent = dados.nome + ": " + dados.mensagem;
    lista.appendChild(item);
  });
}

// ---------- SALVAR dados no banco ----------
formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault(); // impede a página de recarregar

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const mensagem = document.getElementById("mensagem").value;

  try {
    await addDoc(collection(db, "mensagens"), {
      nome: nome,
      email: email,
      mensagem: mensagem,
      criadoEm: serverTimestamp()
    });

    aviso.textContent = "Mensagem enviada com sucesso!";
    formulario.reset();
    carregarMensagens(); // atualiza a lista na tela
  } catch (erro) {
    console.error(erro);
    aviso.textContent = "Erro ao enviar. Aperte F12 e veja o Console.";
  }
});

// Quando a página abre, já mostra o que existe no banco
carregarMensagens();
