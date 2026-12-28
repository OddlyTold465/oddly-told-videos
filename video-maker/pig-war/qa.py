import subprocess,numpy as np,json,sys
O=sys.argv[1];w,h=135,240
r=subprocess.run(["ffmpeg","-v","error","-i",O,"-vf",f"crop=iw:ih*0.68:0:0,scale={w}:{h}","-pix_fmt","gray","-f","rawvideo","-"],capture_output=True).stdout
F=np.frombuffer(r,np.uint8).reshape(-1,h,w).astype(int);d=abs(np.diff(F,axis=0));mv=(d>6).mean((1,2))
dead=mv<.004;run=m=0
for x in dead: run=run+1 if x else 0;m=max(m,run)
print("frames",len(F),"| moving frames %.1f%%"%(100*(~dead).mean()),"| longest still %.2fs"%(m/30),"| avg area moving %.0f%%"%(100*mv.mean()))
