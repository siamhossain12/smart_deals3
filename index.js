const express=require('express');
const cors=require('cors');
require('dotenv').config()
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const e = require('express');

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.6udrpm9.mongodb.net/?appName=Cluster0`;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

const app=express();
const port=process.env.PORT || 3000;
console.log(process.env)
app.use(cors());
app.use(express.json())

app.get('/',(req,res)=>{
    res.send('hello siam');

})


async function run() {
  try {
    
    await client.connect();
    const smartdeals3=client.db("smartdeals3");
    const mycoll=smartdeals3.collection("products");
    const mycollbids=smartdeals3.collection("bids");
    const userCollections=smartdeals3.collection("users");
    
     app.post('/products',async(req,res)=>{
         const newproduct=req.body;
         const result=await  mycoll.insertOne(newproduct);
         res.send(result);
     })
   app.delete('/products/:id',async(req,res)=>{
           const id=req.params.id;
           const query={_id: new ObjectId(id)};
           const result=await mycoll.deleteOne(query);
           res.send(result);

   })
   app.patch('/products/:id',async(req,res)=>{
    const id=req.params.id;
    const query={_id:new ObjectId(id)};
    const updateProduct=req.body;
    const update={
        $set:{
        name:updateProduct.name,
        prize:updateProduct.prize

        }
    }
    const result= await mycoll.updateOne(query,update);
    res.send(result);

   })
   app.get('/products',async(req,res)=>{
    
  

     const sort={price_min:1}
    const cursor=mycoll.find().sort(sort);

   const result= await cursor.toArray();
   res.send(result);
   })
   app.get('/products/:id',async(req,res)=>{
    const id=req.params.id;
    const query={_id: id};

   
   const result= await mycoll.findOne(query);
   res.send(result);
   })
app.get('/products/:id',async(req,res)=>{
    const id=req.params.id;
    const query={_id: new ObjectId(id) };

   
   const result= await mycoll.findOne(query);
   res.send(result);
   })


  //..............for latest product
   app.get('/latestproduct',async(req,res)=>{

    const result=await mycoll.find().sort({created_at : -1}).limit(6).toArray();
    res.send(result);
   })



  //  for users ..............................

  app.post('/users',async(req,res)=>{
    const newUser=req.body;
    const result = await userCollections.insertOne(newUser);
    res.send(result);
  })
  // ********************** for bids *************************************
  app.get('/bids',async(req,res)=>{
 const email=req.query.email;
   console.log(email)
   const query={};
   if(email){
    query.buyer_email=email;
   }

    const cursor = mycollbids.find(query);
    const result= await cursor.toArray();
    res.send(result);
  })

  app.get('/products/bids/:productId',async(req,res)=>{
    const productId= req.params.productId;
    const querry = {product: productId};
    const cursor = mycollbids.find(querry);
    const result = await cursor.toArray();
    res.send(result);
  })

  app.get('/bids',async(req,res)=>{
    const querry={};
    if(querry.email){
      querry.buyer_email=email;

    }
  const cursor=mycollbids.find(querry);
  const result =await cursor.toArray();
  res.send(result);
  })

  app.delete('/bids/:id',async(req,res)=>{
    const id = req.params.id;
    const querry={ _id: new ObjectId(id) }
    const result = await mycollbids.deleteOne(querry);
    res.send(result);
  })

  //  app.delete('/products/:id',async(req,res)=>{
  //          const id=req.params.id;
  //          const query={_id: new ObjectId(id)};
  //          const result=await mycoll.deleteOne(query);

  //  })
  //  app.patch('/products/:id',async(req,res)=>{
  //   const id=req.params.id;
  //   const query={_id:new ObjectId(id)};
  //   const updateProduct=req.body;
  //   const update={
  //       $set:{
  //       name:updateProduct.name,
  //       prize:updateProduct.prize

  //       }
  //   }
  //   const result= await mycoll.updateOne(query,update);
  //   res.send(result);

  //  })
  app.post('/bids',async(req,res)=>{
    const newbids=req.body;
    const result = await mycollbids.insertOne(newbids);
    res.send(result);
  })
   app.delete('/bids/:id',async(req,res)=>{
         const id=req.params.id;
         const query={_id:id};
         const result=await mycollbids.deleteOne(query);
         res.send(result);
   })

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
   
   
  }
}
run().catch(console.dir);


app.listen(port,()=>{
 console.log(`Example app listening on port ${port} `)
})
// client.connect()
// .then(()=>{
//     app.listen(port,()=>{
//  console.log(`Example app listening on  the port ${port} `)
// })
// })
// .catch(console.dir);