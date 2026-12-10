// API starter: connect this endpoint to a private database and private document storage before production.
// Never store uploaded diploma/SKL files in a public folder or expose direct public URLs.
export const config = { api: { bodyParser: false } };
export default async function handler(req,res){
  if(req.method!=="POST") return res.status(405).json({error:"Metode tidak diizinkan."});
  return res.status(503).json({error:"Backend belum dikonfigurasi. Hubungkan database dan penyimpanan dokumen privat sebelum menerima pendaftaran."});
}
