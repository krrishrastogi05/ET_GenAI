export class AudioStreamPlayer {
  private context: AudioContext | null = null;
  private nextTime: number = 0;

  async init() {
    this.context = new AudioContext({ sampleRate: 24000 });
    if (this.context.state === 'suspended') {
      await this.context.resume();
    }
    this.nextTime = this.context.currentTime;
  }

  playPCM16(base64: string) {
    if (!this.context) return;
    const binary = atob(base64);
    const len = binary.length / 2;
    const buffer = this.context.createBuffer(1, len, 24000);
    const channelData = buffer.getChannelData(0);
    const view = new DataView(new ArrayBuffer(2));
    for (let i = 0; i < len; i++) {
      view.setUint8(0, binary.charCodeAt(i * 2));
      view.setUint8(1, binary.charCodeAt(i * 2 + 1));
      channelData[i] = view.getInt16(0, true) / 32768;
    }
    const source = this.context.createBufferSource();
    source.buffer = buffer;
    source.connect(this.context.destination);
    
    const currentTime = this.context.currentTime;
    if (this.nextTime < currentTime) {
      this.nextTime = currentTime;
    }
    source.start(this.nextTime);
    this.nextTime += buffer.duration;
  }

  stop() {
    if (this.context) {
      this.context.close();
      this.context = null;
    }
  }
  
  interrupt() {
     if (this.context) {
        this.context.close();
        this.context = new AudioContext({ sampleRate: 24000 });
        this.nextTime = this.context.currentTime;
     }
  }
}

export class AudioStreamRecorder {
  private context: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private processor: ScriptProcessorNode | null = null;
  private onData: (base64: string) => void;

  constructor(onData: (base64: string) => void) {
    this.onData = onData;
  }

  async start() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("Microphone API not supported or blocked by browser settings.");
    }
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.context = new AudioContext({ sampleRate: 16000 });
    if (this.context.state === 'suspended') {
      await this.context.resume();
    }
    const source = this.context.createMediaStreamSource(this.stream);
    this.processor = this.context.createScriptProcessor(4096, 1, 1);
    
    this.processor.onaudioprocess = (e) => {
      const inputData = e.inputBuffer.getChannelData(0);
      const pcm16 = new Int16Array(inputData.length);
      for (let i = 0; i < inputData.length; i++) {
        pcm16[i] = Math.max(-1, Math.min(1, inputData[i])) * 32767;
      }
      const buffer = new ArrayBuffer(pcm16.length * 2);
      const view = new DataView(buffer);
      for (let i = 0; i < pcm16.length; i++) {
        view.setInt16(i * 2, pcm16[i], true);
      }
      let binary = '';
      const bytes = new Uint8Array(buffer);
      for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      this.onData(btoa(binary));
    };

    source.connect(this.processor);
    this.processor.connect(this.context.destination);
  }

  stop() {
    if (this.processor) {
      this.processor.disconnect();
      this.processor = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach(t => t.stop());
      this.stream = null;
    }
    if (this.context) {
      this.context.close();
      this.context = null;
    }
  }
}
