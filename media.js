export async function uploadFile(bucket,file,userToken,config){
  if(!config?.supabaseUrl||!config?.publishableKey) throw Error('Supabase config missing');
  const { createClient }=await import('https://esm.sh/@supabase/supabase-js@2');
  const client=createClient(config.supabaseUrl,config.publishableKey,{global:{headers:{Authorization:`Bearer ${userToken}`}}});
  const path=`${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g,'_')}`;
  const {data,error}=await client.storage.from(bucket).upload(path,file,{upsert:false});
  if(error) throw error; return data;
}
