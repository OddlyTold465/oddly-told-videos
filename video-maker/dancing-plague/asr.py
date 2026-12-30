import subprocess,numpy as np,sherpa_onnx,sys
a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout,np.float32)
r=sherpa_onnx.OfflineRecognizer.from_nemo_ctc(model="../tts/asr/model.int8.onnx",tokens="../tts/asr/tokens.txt")
for i in range(0,len(a),16000*20):
    s=r.create_stream();s.accept_waveform(16000,a[i:i+16000*20]);r.decode_stream(s);print("ASR:",s.result.text)
