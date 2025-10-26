import axios from 'axios'
import React, { useState } from 'react'

const Addsurvey = () => {

    const [output, changeOutput] = useState(
        { "Name": "","gender":"", "bloodg": "", "mobileno": "", "pinno": "" }
    )

    const [input, changeInput] = useState(
        { "name": "","gender":"", "bloodg": "", "mobileno": "", "pinno": "" }
    )

    const inputHandler = (event) => {
        changeInput({ ...input, [event.target.name]: event.target.value })
    }

    const readValues = () => {
        console.log(input)
        axios.post("http://localhost:4000/create", input).then(
            (response) => {
                changeOutput(response.data)
            }
        ).catch()
    }
    return (
        <div>
            <div className="container">
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                        <div className="row g-3">
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                <label htmlFor="" className="form-label">name</label>
                                <input type="text" className="form-control" name='name' value={input.name} onChange={inputHandler} />
                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                <label htmlFor="" className="form-label">Gender</label>

                                <div className="form-check">
                                    <input className="form-check-input" type="radio" name="gender" id="male" value="Male" onChange={inputHandler} />
                                    <label className="form-check-label" htmlFor="male">Male</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="radio" name="gender" id="female" value="Female" onChange={inputHandler} />
                                    <label className="form-check-label" htmlFor="female">Female</label>
                                </div>


                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                <label htmlFor="" className="form-label">blood group</label>
                                <select  id="" className="form-control" name='bloodg' value={input.bloodg} onChange={inputHandler}>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                </select>
                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                <label htmlFor="" className="form-label">mobile No</label>
                                <input type="text" className="form-control"  />
                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                <label htmlFor="" className="from-label">pinno</label>
                                <input type="text" className="form-control" />
                            </div>
                            <div className="col col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                                <button className="btn btn-success" onClick={readValues}>submit</button>
                            </div>
                            <div class="card">
                                <div class="card-body">
                                    <h5 class="card-title">Name:{output.Name}</h5>
                                    <h5 class="card-title">gender:{output.gender}</h5>
                                    <h6 class="card-subtitle mb-2 text-body-secondary">bloodgroup:{output.bloodg}</h6>
                                    <h6 class="card-subtitle mb-2 text-body-secondary">mobileno:{output.mobileno}</h6>
                                    <h6 class="card-subtitle mb-2 text-body-secondary">pin no:{output.pinno}</h6>


                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Addsurvey