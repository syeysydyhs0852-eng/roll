export async function downloadFile(url,filename='rolly-video.mp4'){
  const a=document.createElement('a'); a.href=url; a.download=filename; a.rel='noopener'; document.body.appendChild(a); a.click(); a.remove();
  return {started:true,filename};
}
