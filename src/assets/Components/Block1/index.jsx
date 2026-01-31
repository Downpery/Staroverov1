import React from 'react'
import group from '../../photo/Block1/group.png'
import photo1 from '../../photo/Block1/photo1.png'
import photo2 from '../../photo/Block1/photo2.png'
import photo3 from '../../photo/Block1/photo3.png'
import lineyka from '../../photo/Block1/lineyka.png'

const Block1 = () => {
  return (
    <div className=''>
        <div className='w-full overflow-hidden h-140.5 absolute'>
            <img src={group} className="h-full w-auto mx-auto object-cover"></img>
        </div>
        <div className='relative items-center justify-center flex gap-13'>
            <div className='flex flex-col items-center h-140.5 justify-center'>
                <div className='mr-28'>
                    <p className='text-[#EF7F04] font-bold text-[24px]'>Окна хаус -</p>
                    <p className='text-white font-thin text-[36px] whitespace-pre-line leading-tight'>{`Профессиональный подход \n к остеклению`}</p>
                </div>
                <div className='flex gap-8.25 mt-4.5'>
                    <div className='flex flex-col gap-5'>
                        <img src={photo1} className='w-[92.17px]'></img>
                        <p className='text-[14px] text-white whitespace-pre-line ml-4'>{`Современные окна\n и балконные конструкции\n по доступным ценам`}</p>
                    </div>
                    <div className='flex flex-col gap-5'>
                        <img src={photo2} className='w-[69.14px]'></img>
                        <p className='text-[14px] text-white whitespace-pre-line'>{`Квалифицированный\n подход к решению задач\n любой сложности`}</p>
                    </div>
                    <div className='flex flex-col gap-5'>
                        <img src={photo3} className='w-18.25'></img>
                        <p className='text-[14px] text-white whitespace-pre-line'>{`Гарантия\n высочайшего качества\n нашей продукции`}</p>
                    </div>
                </div>
            </div>
            <div className='bg-white w-101.5 h-107 rounded-[10px] items-center justify-center flex flex-col relative'>
                <div className='flex flex-col items-center justify-center gap-6.25'>
                    <p className='font-bold text-[18px]'>Вызвать замерщика на дом</p>
                    <div className='flex flex-col gap-3.5'>
                        <div className='flex flex-col gap-3.75 items-center justify-center'>
                            <input placeholder='Представьтесь, пожалуйста' className='bg-[#E2E2E2] w-[322.5px] h-10 pl-2 rounded-[3px] text-[14px]'></input>
                            <input placeholder='Номер телефона' className='bg-[#E2E2E2] w-[322.5px] h-10 pl-2 rounded-[3px] text-[14px]'></input>
                            <input placeholder='E-mail' className='bg-[#E2E2E2] w-[322.5px] h-10 pl-2 rounded-[3px] text-[14px]'></input>
                        </div>
                        <div className='flex gap-2.5 items-center justify-center'>
                            <input type='checkbox' className='w-6.25 h-6.25 accent-white border'></input>
                            <p className='whitespace-pre-line text-[12px]'>{`Согласен на обработку персональных данных\n в соответствии с `}<span className='text-[#4B67AF] cursor-pointer hover:underline duration-300'>политикой конфиденциальности</span> </p>
                        </div>
                    </div>
                    <button className='bg-[#EF7F04] w-49.75 h-[54.5px] rounded-[3px] font-bold text-[14px] text-white cursor-pointer'>Отправить заявку</button>
                </div>
            </div>
            <img src={lineyka} className='absolute right-21 top-103'></img>
        </div>
    </div>
  )
}

export default Block1