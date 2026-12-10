export default async function handler(req,res){
  if(req.method!=="GET") return res.status(405).json({error:"Metode tidak diizinkan."});
  return res.status(503).json({error:"Pengecekan status akan aktif setelah database dikonfigurasi."});
}
