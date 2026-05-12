import './Twitter.css'
import img from '../../assets/img.svg'
import logo from '../../assets/logo.svg'
import logo2 from '../../assets/logo2.svg'
import logo3 from '../../assets/logo3.svg'

function Twitter({ setShowLogin2 }) {
    return (
        <div className='ota'>
            <img className='img' src={img} alt="" />
            <div className='box__ota'>
                <img src={logo} alt="" />
                <h1>Happening now</h1>
                <h3>Join Twitter today</h3>

                <div className='box'>
                    <button className='btn'> <img src={logo2} alt="" />Sign up with Google</button>
                    <button className='btn2'> <img src={logo3} alt="" />Sign up with Apple</button>
                    {/* <button className='btn3'>Sign up with phone or email</button> */}

                </div>

                <div className='box2'>
                    <h5>By singing up you agree to the <span className='span'>Terms of Service</span>  and <span className='span'>Privacy Policy</span>  , including <span className='span'>Cookie Use</span> .</h5>
                    <h4>Already have an account?
                         <a
                        onClick={(e) => {
                            e.preventDefault();
                            setShowLogin2(true);
                        }}
                        className='A'
                        href=""
                    >
                        Log in
                    </a> 
                    </h4>
                </div>

            </div>
        </div>
    )
}
export default Twitter