
import './Navbar.css'

function Navbar() {
  return (
    <div className="App">
        <div className='nar'>     
            <div className="deas" >
                <p class="p1">Получи скидку 50% на первый месяц аренды или бесплатный переезд!</p>
            </div>
            <div class="timn">
               <button>Как это работает</button>
            </div>
            <div className='sef'>
              <div class="lin">
                   <img src="img/Ver.png" alt=""></img>
                  <p class="p1">Вы находите помещение</p>
                  <p class="p2">Направляете нам ссылку 
на  объявление, мы свяжемся с собственником и назначим встречу</p>
              </div>
              <div class="lin">
                   <img src="img/cor.png" alt=""></img>
                  <p class="p1">Мы выезжаем с вами как агенты</p>
                  <p class="p2">Вместе с вами отправляемся к собственнику помещения 
в качестве агентов</p>
              </div>
              <div class="lin">
                   <img src="img/koj.png" alt=""></img>
                  <p class="p1">Оплата комисии</p>
                  <p class="p2">Собственник платит нам 
комиссию, и мы делимся ею 
с вами на месте</p>
              </div>
            </div>
        </div>
    </div>
  );
}

export default Navbar;