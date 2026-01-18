import axios from 'axios';
import type { AxiosResponse } from 'axios';
import type { ApiResponse } from './types/resReq.ts';
import { useEffect, useState } from 'react';
import Image from './components/image.tsx';

function App() {
  const [loading, setLoading] = useState(false);
  const [pageVar, setPageVar] = useState(1)
  const [imageData, setImageData] = useState<ApiResponse[]>([]);

  const getData = async (page: number = pageVar, limit: number = 20): Promise<void> => {
    const URL: string = `https://picsum.photos/v2/list?page=${page}&limit=${limit}`;
    try {
      setLoading(true);
      const response: AxiosResponse<ApiResponse[]> = await axios.get<ApiResponse[]>(URL);
      const data: Array<ApiResponse> = response.data;
      setImageData(data);
    } catch (error) {
      console.error("Failed to fetch images", error);
    }
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData(pageVar);
  }, [pageVar]);

const printImageData =
  !loading && imageData.length > 0 ? (
    imageData.map((img) => <Image key={img.id} {...img} />)
  ) : (
       <h3 className='absolute top-1/2 left-1/2 text-gray-200 -translate-x-1/2 -translate-y-1/2'>Loading...</h3>
  );

  const navigationButtons = !loading && ImageData.length > 0 ? (
    <>
      <button onClick={() => {
        if (pageVar > 1) {
          setPageVar(prev => prev - 1);
        }
      }}
        className='bg-gray-200 px-4 py-2 text-gray-900 rounded-lg cursor-pointer text-sm active:scale-95'>
        Previous
      </button>
      <h1 className='font-semibold'>Page {pageVar}</h1>
      <button onClick={() => {
        setPageVar(prev => prev + 1);
      }}
        className='bg-gray-200 px-4 py-2 text-gray-900 rounded-lg cursor-pointer text-sm active:scale-95'>
        Next
      </button>
    </>
  ) : null;


  return (
    <>
      <div className="bg-gray-600 p-4 overflow-auto h-screen text-white">
        <div className='flex justify-center items-center flex-col mb-8'>
          <h1 
            className="text-white px-5 py-2 text-3xl font-bold">
            React Gallery
          </h1>
          <p>A collection of Imaged sources from
            <a href="picsum.photos">picsum.photos</a>
            <span className='mx-2 px-2 py-1 rounded-full bg-gray-200 text-gray-950'>{pageVar}</span></p>
        </div>
        <div className='flex flex-wrap gap-3 p-4'>
          {printImageData}
        </div>
        <div className='flex justify-center items-center my-4 gap-5'>
          {navigationButtons}
        </div>
      </div>
    </>
  )
}

export default App
