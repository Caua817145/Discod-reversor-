<template>
  <div class="flex h-screen bg-[#313338] text-gray-100 font-sans overflow-hidden">
    <aside class="w-[72px] bg-[#1E1F22] flex flex-col items-center py-3 gap-2">
      <div class="w-12 h-12 bg-[#5865F2] rounded-[24px] hover:rounded-[16px] transition-all duration-200 flex items-center justify-center cursor-pointer">
        <span class="font-bold text-xl">D</span>
      </div>
      <hr class="w-8 border-[#35363c] border-t-2 my-1" />
      <div class="w-12 h-12 bg-[#313338] rounded-[24px] hover:rounded-[16px] hover:bg-[#23a559] transition-all duration-200 flex items-center justify-center cursor-pointer text-[#23a559] hover:text-white">
        <span class="text-2xl">+</span>
      </div>
    </aside>

    <section class="w-60 bg-[#2B2D31] hidden md:flex flex-col">
      <header class="h-12 shadow-md flex items-center px-4 font-bold border-b border-[#1E1F22]">
        Meu Servidor
      </header>
      <div class="flex-1 p-2 space-y-1">
        <div class="bg-[#3F4147] px-2 py-1.5 rounded text-white cursor-pointer"># geral</div>
        <div class="px-2 py-1.5 rounded text-gray-400 hover:bg-[#35373C] hover:text-gray-200 cursor-pointer"># projetos</div>
      </div>
    </section>

    <main class="flex-1 flex flex-col min-w-0">
      <header class="h-12 shadow-sm flex items-center px-4 border-b border-[#1E1F22] gap-2">
        <span class="text-gray-400 text-2xl">#</span>
        <span class="font-semibold text-white">geral</span>
      </header>

      <div class="flex-1 overflow-y-auto p-4 space-y-4">
        <div v-for="(msg, i) in messages" :key="i" class="flex gap-4 hover:bg-[#2e3035] p-1 -ml-1 rounded">
          <div class="w-10 h-10 rounded-full bg-gray-600 flex-shrink-0"></div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-medium text-white">{{ msg.author }}</span>
              <span class="text-xs text-gray-400">{{ msg.time }}</span>
            </div>
            <p class="text-gray-300">{{ msg.text }}</p>
          </div>
        </div>
      </div>

      <footer class="p-4">
        <div class="bg-[#383A40] rounded-lg flex items-center px-4 py-2.5">
          <input 
            v-model="currentMsg" 
            @keyup.enter="send"
            placeholder="Conversar em #geral" 
            class="bg-transparent flex-1 outline-none text-gray-200 placeholder-gray-500"
          />
        </div>
      </footer>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { io } from 'socket.io-client';

const socket = io('http://localhost:3001'); // Mude para o link do seu backend no deploy
const messages = ref([]);
const currentMsg = ref('');
const room = 'geral';
const author = 'Dev_' + Math.floor(Math.random() * 1000);

onMounted(() => {
  socket.emit('join_room', room);

  socket.on('receive_message', (data) => {
    messages.value.push(data);
  });
});

const send = () => {
  if (currentMsg.value !== '') {
    const msgData = {
      room: room,
      author: author,
      text: currentMsg.value,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    socket.emit('send_message', msgData);
    currentMsg.value = '';
  }
};
</script>
