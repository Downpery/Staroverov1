import React from 'react'
import logo from '../../photo/Header/logo.png'
import photo1 from '../../photo/Header/photo1.png'
import photo2 from '../../photo/Header/photo2.png'

const Header = () => {
  return (
    <div className='flex items-center justify-center gap-15 h-25 relative'>
        <img src={logo} className='cursor-pointer'></img>
        <div className="flex gap-7.5 h-25">
            {[
                'Услуги',
                'Продукция',
                'О компании',
                'Портфолио',
                'Вопрос-ответ',
                'Контакты',
            ].map((item) => (
                <div key={item} className="group relative cursor-pointer h-25 flex flex-col items-center justify-center">
                    <span className="absolute top-0 left-0 w-full h-0.5 bg-[#EF7F04] opacity-0 group-hover:opacity-100 transition duration-200"/>
                    <p className="text-[16px] group-hover:text-[#EF7F04] transition duration-200">
                    {item}
                    </p>
                </div>
            ))}
        </div>
        <div className='flex gap-3.5'>
            <button className='bg-[#EF7F04] w-42.25 h-10 items-center justify-center flex gap-[12.5px] cursor-pointer rounded-[3px]'>
                <img src={photo1}></img>
                <p className='text-[13px] font-bold text-white'>Заявка на замер</p>
            </button>
            <button className='bg-[#3B3A63] w-43 h-10 items-center justify-center flex gap-[12.5px] cursor-pointer rounded-[3px]'>
                <img src={photo2}></img>
                <p className='text-[13px] font-bold text-white'>Заказать расчет</p>
            </button>
        </div>
    </div>
  )
}

export default Header