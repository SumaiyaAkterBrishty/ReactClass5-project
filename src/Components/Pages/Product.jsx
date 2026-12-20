
import React, { useEffect, useState } from 'react'
import Container from '../Container'
import axios from 'axios'
import Images from '../Images'
import Button from '../Button'

const Product = () => {

    let [data,setData]= useState([])

         useEffect(() => {

            async function viewData() {

              let response = await axios.get('https://dummyjson.com/products?limit=0')

               setData(response.data.products)

      }

       viewData()

  }, [])

  return (
    <>
      <Container>

        <div className=' flex flex-wrap justify-between'>{
             
             data.map((item)=>(

                // <div className=" w-[24%]  shadow-2xl px-8 py-4 rounded-2xl gap-y-6 "  key={item.id}>

                //     <Images ImgSrc={item.thumbnail} />
                      
                //       <h3 className='text-2xl'>{item.title}</h3>
                //        <p className='text-gray-700 my-3 line-clamp-3'>{item.description}</p>
                          
                //         <Button className={"text-2xl bg-teal-900 w-full text-black-700 line-clamp-1"}>Add</Button>

                // </div>
  <div className="w-[24%] shadow-2xl px-8 py-4 rounded-2xl gap-y-6"
  key={item.id}>

  <Images ImgSrc={item.thumbnail} />

  <h3 className="text-2xl line-clamp-2 h-[60px]">
    {item.title}
  </h3>

  <p className="text-gray-700 my-3 line-clamp-5 h-[122px]">
    {item.description}
  </p>

  <Button className="text-2xl bg-teal-900 w-full">
    Add
  </Button>

</div>

     


             ))
            
            }</div>

      </Container>
    </>
  )
}

export default Product
