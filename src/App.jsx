import React from 'react'
import NavItem from './Component/NavItem';
import Carousel from './Component/Carousel';
import Heading from './Component/Heading';
import Paragraph from './Component/Paragraf';
import ProductCard from './Component/ProductCard';
import Logo2 from '../public/logo-2.png';
import Gambar1 from '../public/gambar1.jpg'
import Gambar2 from '../public/gambar2.jpg';
import Gambar3 from '../public/gambar3.jpg';
import Gambar4 from '../public/gambar4.jpg';
import Gambar5 from '../public/gambar5.jpg';
import Gambar6 from '../public/gambar6.jpg';
import Gambar7 from '../public/gambar7.jpg';
import Gambar8 from '../public/gambar8.jpg';

const App = () => {
  const menus = ['Home', 'Product', 'Artikel', 'About Us'];

  const gambarIg = [
    Gambar1,
    Gambar2,
    Gambar3,
    Gambar4,
    Gambar5,
    Gambar6,
    Gambar7,
    Gambar8
  ];

  const images = [
    'https://obhtropica.com/wp-content/uploads/2025/07/obh-tropica-extra.jpg',
    'https://obhtropica.com/wp-content/uploads/2025/01/obh-tropica-expectorant-1536x436.jpg',
    'https://obhtropica.com/wp-content/uploads/2025/03/obh-tropica-plus.jpg'
  ];

  const products = [
    {
      image: 'https://obhtropica.com/wp-content/uploads/2025/01/obh-tropica-expectorant.png',
      title: 'OBH TROPICA EXPECTORANT',
      description: 'Meredakan batuk berdahak dengan dahak berlebih',
    },
    {
      image: 'https://obhtropica.com/wp-content/uploads/2025/01/obh-tropica-extra-mentol.png',
      title: 'OBH TROPICA EXTRA',
      description: 'Meredakan batuk berdahak dan pilek',
    },
    {
      image: 'https://obhtropica.com/wp-content/uploads/2025/01/obh-tropica-plus-mentol.png',
      title: 'OBH TROPICA PLUS',
      description: 'Meredakan batuk dengan gejala pilek dan demam',
    },
  ]


  return (
    <div className='w-full'>
      <div className="navbar bg-base-100 pt-2 pb-5 px-10">
        <div className='flex justify-between items-center w-full'>
          <img src="https://obhtropica.com/wp-content/uploads/2020/09/logo-obh-tropica-300.png" width={90} />
          <div>
            <ul className="flex flex-row gap-10 font-medium">
              {menus.map((item, key) => (
                <NavItem key={key} label={item} />
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className='w-full mx-auto'>
        <Carousel image={images} />
      </div>

      <div className='grid grid-cols-3 mx-40 my-30 items-center'>
        <div className='col-span-2 flex flex-col gap-10'>
          <Heading className='text-4xl'>OBH TROPICA Obat Batuk
            Pilihan Keluarga Indonesia</Heading>
          <Paragraph className='text-justify'>OBH TROPICA sudah hadir di Indonesia sejak tahun 2005,
            bertahun-tahun telah menjadi pilihan obat batuk keluarga baik dewasa maupun anak-anak.
            Terdaftar resmi di Badan Pengawas Obat dan Makanan Republik Indonesia.</Paragraph>
          <button className="flex items-center font-semibold">
            <span className="text-xl mr-2"><img src="https://obhtropica.com/wp-content/uploads/2020/09/button-obh-tropica-20.png" className='w-[100%]' alt="" /></span>
            <Paragraph>
              About Us
            </Paragraph>
          </button>
        </div>

        <div className='flex justify-end items-center'>
          <img
            src="https://obhtropica.com/wp-content/uploads/2020/09/logo-obh-tropica-300.png"
            alt="OBH Tropica"
            className='max-w-full h-auto w-64'
          />
        </div>
      </div>
      <div>
        <section className="bg-gray-50 px-30 py-30 text-center">
          <div className="flex items-center justify-between px-10 mb-10">
            <Heading className="">Produk-Produk Kami</Heading>
            <button className="flex items-center font-semibold">
              <span className="text-xl mr-2"><img src="https://obhtropica.com/wp-content/uploads/2020/09/button-obh-tropica-20.png" className='w-[30px]' alt="" /></span>
              <Heading>
                Lihat Selengkapnya
              </Heading>
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {products.map((p, index) => (
              <ProductCard
                key={index}
                image={p.image}
                title={p.title}
                description={p.description}
              />
            ))}
          </div>
        </section>
      </div>
      <div className='grid grid-cols-3 mx-40 my-20 items-center'>
        <div className='col-span-2 flex flex-col gap-5'>
          <Heading className="text-2xl font-bold leading-snug">
            5 Tips Membujuk<br />Si Kecil Minum Obat
          </Heading>
          <Paragraph className='text-justify'>Tidak bisa kita pungkiri bahwa si kecil terkadang
            enggan minum obat ketika sakit. Entah itu mungkin karena rasanya yang pahit, atau
            jumlah obatnya yang banyak. Tetapi jangan pernah memaksa si kecil untuk mengonsumsi obatnya ya.</Paragraph>
          <button className="flex items-center font-semibold">
            <span className="text-xl mr-2"><img src="https://obhtropica.com/wp-content/uploads/2020/09/button-obh-tropica-20.png" className='w-[100%]' alt="" /></span>
            <Paragraph>
              Baca Selengkapnya ...
            </Paragraph>
          </button>
        </div>

        <div className='flex justify-end items-center pl-5'>
          <img
            src="https://obhtropica.com/wp-content/uploads/2020/09/anak-minum-obat-batuk.png"
            className='w-full'
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-8 mx-40 my-20">
        <div className="card bg-base-100 shadow-md">
          <figure className="w-full aspect-video">
            <iframe
              className="w-full h-full rounded-t-lg"
              src="https://www.youtube.com/embed/cacz2vvO-mE"
              title="Video 1"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </figure>
        </div>

        <div className="card bg-base-100 shadow-md">
          <figure className="w-full aspect-video">
            <iframe
              className="w-full h-full rounded-t-lg"
              src="https://www.youtube.com/embed/WfkHv0fZjFE"
              title="Video 2"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </figure>
        </div>
      </div>
      <div className="w-full px-40 py-20 text-center bg-gray-50">
        <div className="flex items-center justify-start gap-3 mb-6">
          <img
            src="https://obhtropica.com/wp-content/uploads/2020/09/instagram-obh-tropica-1.png"
            alt="Instagram"
            className="w-8 h-8"
          />
          <Heading >Follow Us On Instagram</Heading>
        </div>


        <a href='#' className="flex flex-row items-center justify-start gap-4 mb-8 pl-10">
          <img
            src={Logo2}
            alt="OBH Tropica"
            className="w-16 h-16 rounded-full hover:bg-black transition-all duration-200"
          />
          <div className='flex flex-col items-start'>
            <Heading className="font-semibold text-lg">@obh.tropica</Heading>
            <Paragraph >
              OBH Tropica adalah salah satu produk dari PT Tropica Mas Pharmaceuticals
            </Paragraph>
          </div>
        </a>


        <div className="grid grid-cols-4 gap-4 mb-8">
          {gambarIg.map((item, key) => (
            <div key={key} className="relative w-full aspect-square overflow-hidden">
              <img
                src={item}
                alt={`post${key}`}
                className="w-full h-full object-cover "
              />
            </div>
          ))}
        </div>


        <div className="flex justify-center gap-4">
          <button className="btn btn-outline btn-sm">Load More</button>
          <a
            href="https://www.instagram.com/obh.tropica/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-info btn-sm"
          >
            Follow on Instagram
          </a>
        </div>
      </div>
      <footer className="bg-white text-black mx-40 my-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">


          <div className="flex flex-col items-start">
            <img
              src="https://obhtropica.com/wp-content/uploads/2020/09/logo-obh-tropica.jpg?q=100&w=300&fm=webp"
              alt="OBH Tropica Logo"
              className="w-28 mb-4"
            />
            <Heading className="text-sm font-medium">© Copyright 2020 OBH Tropica</Heading>
            <Heading className="text-sm font-medium">All right reserved</Heading>
          </div>


          <div>
            <h3 className="text-orange-600 font-semibold text-lg mb-3">Sitemap</h3>
            <ul className="space-y-1 text-sm">
              <li><a href="#" className="">Home</a></li>
              <li><a href="#" className="">Product</a></li>
              <li><a href="#" className="">Artikel</a></li>
              <li><a href="#" className="">About Us</a></li>
            </ul>
          </div>


          <div>
            <h3 className="text-orange-600 font-semibold text-lg mb-3">Contact Us</h3>
            <p className="text-sm">info@obhtropica.com</p>
            <p className="text-sm">+62 22 20502404</p>
            <p className="text-sm">Komplek Holis Regenci Blok M47</p>
            <p className="text-sm">Bandung – Jawa Barat</p>
          </div>


          <div>
            <h3 className="text-orange-600 font-semibold text-lg mb-3">Follow Us</h3>
            <div className="flex gap-3 mt-2">
              <a href="#" className="bg-black text-white p-2 rounded-full">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="#" className="bg-black text-white p-2 rounded-full">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App