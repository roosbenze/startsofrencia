// Aplicação Start sofrência
class StartSofrencia {
    constructor() {
        this.currentWorkout = null;
        this.currentTrainingType = 'masculino'; // 'masculino' ou 'feminino'
        this.completedSeries = new Map();
        this.restTimer = null;
        this.restTimeRemaining = 0;
        this.workoutStartTime = null;
        
        this.initializeApp();
        this.bindEvents();
    }

    initializeApp() {
        // Registrar service worker para PWA
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('sw.js').catch(console.error);
        }
        
        // Mostrar tela de seleção de tipo de treino
        this.showScreen('training-type-screen');
    }

    bindEvents() {
        // Botões de seleção de tipo de treino
        document.querySelectorAll('.training-type-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const type = e.currentTarget.dataset.type;
                this.selectTrainingType(type);
            });
        });

        // Botões de seleção de dia
        document.querySelectorAll('.day-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const day = e.currentTarget.dataset.day;
                this.loadWorkout(day);
            });
        });

        // Botão voltar
        document.getElementById('back-btn').addEventListener('click', () => {
            this.showScreen('home-screen');
            this.resetWorkout();
        });

        // Botão voltar para seleção de tipo
        document.getElementById('back-to-type-btn').addEventListener('click', () => {
            this.showScreen('training-type-screen');
            this.resetWorkout();
        });

        // Botão finalizar treino
        document.getElementById('finish-workout-btn').addEventListener('click', () => {
            this.showSummary();
        });

        // Botão novo treino
        document.getElementById('new-workout-btn').addEventListener('click', () => {
            this.showScreen('training-type-screen');
            this.resetWorkout();
        });

        // Botão compartilhar
        document.getElementById('share-btn').addEventListener('click', () => {
            this.shareWorkout();
        });

        // Botão pular descanso
        document.getElementById('skip-rest-btn').addEventListener('click', () => {
            this.stopRestTimer();
        });
    }

    selectTrainingType(type) {
        this.currentTrainingType = type;
        this.showScreen('home-screen');
        
        // Atualizar o título da tela inicial
        const subtitle = type === 'masculino' 
            ? 'Treino Semanal - Hipertrofia e Força'
            : 'Emagrecimento e Fortalecimento';
        document.getElementById('app-subtitle').textContent = subtitle;
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    loadWorkout(day) {
        const treinoType = treinoData[this.currentTrainingType];
        this.currentWorkout = treinoType.dias[day];
        this.completedSeries.clear();
        this.workoutStartTime = new Date();
        
        // Atualizar cabeçalho
        document.getElementById('workout-title').textContent = this.currentWorkout.nome;
        document.getElementById('workout-group').textContent = this.currentWorkout.grupo;
        
        // Mostrar cardio se existir (treino feminino)
        if (this.currentWorkout.cardio) {
            document.getElementById('cardio-section').classList.remove('hidden');
            document.getElementById('cardio-duration').textContent = this.currentWorkout.cardio.duracao;
            document.getElementById('cardio-exercise').textContent = this.currentWorkout.cardio.exercicio;
        } else {
            document.getElementById('cardio-section').classList.add('hidden');
        }
        
        // Carregar aquecimento
        document.getElementById('warmup-duration').textContent = this.currentWorkout.aquecimento.duracao;
        const warmupList = document.getElementById('warmup-list');
        warmupList.innerHTML = '';
        this.currentWorkout.aquecimento.exercicios.forEach(exercicio => {
            const li = document.createElement('li');
            li.textContent = exercicio;
            warmupList.appendChild(li);
        });
        
        // Carregar exercícios
        this.loadExercises();
        
        // Mostrar tela de treino
        this.showScreen('workout-screen');
    }

    loadExercises() {
        const container = document.getElementById('exercises-container');
        container.innerHTML = '';
        
        this.currentWorkout.exercicios.forEach((exercicio, index) => {
            const exerciseDiv = document.createElement('div');
            exerciseDiv.className = 'exercise-item';
            exerciseDiv.innerHTML = `
                <div class="exercise-header">
                    <div class="exercise-name">${exercicio.nome}</div>
                    <div class="exercise-info">
                        ${exercicio.series}x${exercicio.repeticoes} | Descanso: ${exercicio.descanso}s
                        ${exercicio.grupo ? `<div class="exercise-group">${exercicio.grupo}</div>` : ''}
                    </div>
                </div>
                <div class="series-container" data-exercise="${index}">
                    ${this.createSeriesButtons(exercicio.series, index)}
                </div>
            `;
            container.appendChild(exerciseDiv);
        });
        
        // Bind eventos das séries
        this.bindSeriesEvents();
    }

    createSeriesButtons(totalSeries, exerciseIndex) {
        let buttons = '';
        for (let i = 1; i <= totalSeries; i++) {
            buttons += `<button class="series-btn" data-exercise="${exerciseIndex}" data-series="${i}">Série ${i}</button>`;
        }
        return buttons;
    }

    bindSeriesEvents() {
        document.querySelectorAll('.series-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const exerciseIndex = parseInt(e.target.dataset.exercise);
                const seriesNumber = parseInt(e.target.dataset.series);
                this.completeSeries(exerciseIndex, seriesNumber, e.target);
            });
        });
    }

    completeSeries(exerciseIndex, seriesNumber, buttonElement) {
        // Marcar série como concluída
        const key = `${exerciseIndex}-${seriesNumber}`;
        this.completedSeries.set(key, true);
        
        // Atualizar visual do botão
        buttonElement.classList.add('completed');
        buttonElement.textContent = `Série ${seriesNumber} ✓`;
        
        // Vibrar dispositivo
        this.vibrate();
        
        // Iniciar timer de descanso
        const exercicio = this.currentWorkout.exercicios[exerciseIndex];
        this.startRestTimer(exercicio.descanso);
        
        // Verificar se treino foi concluído
        this.checkWorkoutCompletion();
    }

    startRestTimer(seconds) {
        // Limpar timer anterior se existir
        if (this.restTimer) {
            clearInterval(this.restTimer);
            this.restTimer = null;
        }
        
        this.restTimeRemaining = seconds;
        this.showRestTimer();
        
        // CORREÇÃO: Usar 1000ms para contar 1 segundo corretamente
        this.restTimer = setInterval(() => {
            this.restTimeRemaining--;
            this.updateRestTimerDisplay();
            
            if (this.restTimeRemaining <= 0) {
                this.stopRestTimer();
                this.playNotificationSound();
                this.vibrate();
            }
        }, 1000); // 1000 milissegundos = 1 segundo
    }

    stopRestTimer() {
        if (this.restTimer) {
            clearInterval(this.restTimer);
            this.restTimer = null;
        }
        this.hideRestTimer();
    }

    showRestTimer() {
        document.getElementById('rest-timer').classList.remove('hidden');
        this.updateRestTimerDisplay();
    }

    hideRestTimer() {
        document.getElementById('rest-timer').classList.add('hidden');
    }

    updateRestTimerDisplay() {
        const minutes = Math.floor(this.restTimeRemaining / 60);
        const seconds = this.restTimeRemaining % 60;
        
        document.getElementById('timer-minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('timer-seconds').textContent = seconds.toString().padStart(2, '0');
    }

    checkWorkoutCompletion() {
        const totalSeries = this.currentWorkout.exercicios.reduce((total, ex) => total + ex.series, 0);
        const completedCount = this.completedSeries.size;
        
        if (completedCount === totalSeries) {
            document.getElementById('finish-workout-btn').classList.remove('hidden');
        }
    }

    showSummary() {
        const now = new Date();
        const workoutDuration = Math.round((now - this.workoutStartTime) / 1000 / 60);
        
        // Data atual
        document.getElementById('summary-date').textContent = now.toLocaleDateString('pt-BR');
        
        // Treino realizado
        document.getElementById('summary-workout').textContent = 
            `${this.currentWorkout.nome} - ${this.currentWorkout.grupo}`;
        
        // Lista de exercícios
        const summaryList = document.getElementById('summary-list');
        summaryList.innerHTML = '';
        
        this.currentWorkout.exercicios.forEach((exercicio, index) => {
            const completedForExercise = this.getCompletedSeriesForExercise(index);
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${exercicio.nome}</span>
                <span><strong>${completedForExercise} de ${exercicio.series} séries</strong></span>
            `;
            summaryList.appendChild(li);
        });
        
        // Estatísticas
        const totalSeries = this.currentWorkout.exercicios.reduce((total, ex) => total + ex.series, 0);
        document.getElementById('total-series').textContent = this.completedSeries.size;
        document.getElementById('total-time').textContent = `~${workoutDuration} min`;
        
        this.showScreen('summary-screen');
    }

    getCompletedSeriesForExercise(exerciseIndex) {
        let count = 0;
        const totalSeries = this.currentWorkout.exercicios[exerciseIndex].series;
        
        for (let i = 1; i <= totalSeries; i++) {
            const key = `${exerciseIndex}-${i}`;
            if (this.completedSeries.has(key)) {
                count++;
            }
        }
        
        return count;
    }

    shareWorkout() {
        if (navigator.share) {
            const shareData = {
                title: 'Start sofrência - Resumo do Treino',
                text: `Concluí meu treino de ${this.currentWorkout.grupo} com ${this.completedSeries.size} séries!`,
                url: window.location.href
            };
            
            navigator.share(shareData).catch(console.error);
        } else {
            // Fallback para dispositivos que não suportam Web Share API
            const text = `Concluí meu treino de ${this.currentWorkout.grupo} com ${this.completedSeries.size} séries! #StartSofrencia`;
            
            if (navigator.clipboard) {
                navigator.clipboard.writeText(text).then(() => {
                    alert('Texto copiado para a área de transferência!');
                });
            } else {
                alert('Compartilhamento não suportado neste dispositivo.');
            }
        }
    }

    resetWorkout() {
        this.currentWorkout = null;
        this.completedSeries.clear();
        this.stopRestTimer();
        this.workoutStartTime = null;
        
        // Esconder botão finalizar
        document.getElementById('finish-workout-btn').classList.add('hidden');
    }

    vibrate() {
        if ('vibrate' in navigator) {
            navigator.vibrate([200, 100, 200]);
        }
        
        // Adicionar classe de animação visual
        document.body.classList.add('vibrate');
        setTimeout(() => {
            document.body.classList.remove('vibrate');
        }, 300);
    }

    playNotificationSound() {
        // Criar contexto de áudio
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Criar oscilador para o som
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            // Configurar som (frequência e duração)
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime + 0.2);
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        } catch (error) {
            console.log('Áudio não suportado:', error);
        }
    }
}

// Inicializar aplicação quando DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new StartSofrencia();
});
