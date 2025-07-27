import React from "react";
import "../css/StudentTeam.css";
import Abhishank from "../../../Images/StudentTeam/24-25/Abhishank.jpg";
import Aman from "../../../Images/StudentTeam/24-25/Aman.jpeg";
import Ankitk from "../../../Images/StudentTeam/24-25/Ankitk.jpg";
import Ankit from "../../../Images/StudentTeam/24-25/Ankit.jpg";
import Aryan from "../../../Images/StudentTeam/24-25/Aryan.jpg";
import Atharv from "../../../Images/StudentTeam/24-25/Atharv.jpg";
import Destiny from "../../../Images/StudentTeam/24-25/Destiny.jpg";
import Gaurvi from "../../../Images/StudentTeam/24-25/Gaurvi.jpg";
import Harshita from "../../../Images/StudentTeam/24-25/Harshita.jpg";
import Ishika from "../../../Images/StudentTeam/24-25/Ishika.jpg";
import Jagriti from "../../../Images/StudentTeam/24-25/Jagriti.jpg";
import Manish from "../../../Images/StudentTeam/24-25/Manish.jpeg";
import ManishR from "../../../Images/StudentTeam/24-25/ManishR.jpg";
import Nancy from "../../../Images/StudentTeam/24-25/Nancy.png";
import Nitin from "../../../Images/StudentTeam/24-25/Nitin.jpg";
import Radhika from "../../../Images/StudentTeam/24-25/Radhika.jpg";
import Sandeep from "../../../Images/StudentTeam/24-25/Sandeep.jpg";
import Sumukh from "../../../Images/StudentTeam/24-25/Sumukh.jpg";

import { Row, Container } from "react-bootstrap";
import { StudentIdentityCard } from "../../../components/Javascript/StudentIdentityCard";
import { BsFillHeartFill } from 'react-icons/bs';
export const Team24_25 = () => {
  return (
    <>
      <Container style={{ background: "#f7f8f9" }}>
        <h1 className="text-center headingStudent1 my-5">Central Team 2024-25</h1>
        <Row>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard
              studImg={Ankitk}
              name="Ankit Khichar"
              pos="Team Leader"
              email="Email: ankit_k3@ce.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/ankit-khichar-49b827262"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard
              studImg={Aman}
              name="Aman Kumar"
              pos="Overall Student Coordinator"
              email="Email:  aman_k@hs.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/aman-kumar-iitr"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard
              studImg={Atharv}
              name=" Atharva Sonare"
              pos="Overall Co-ordinator for Media and Outreach"
              email="Email: atharva_ns@ece.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/atharva-sonare-7489011b9"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard
              studImg={Ankit}
              name="Ankit Lal"
              pos="Overall Co-ordinator for Documentation"
              email="Email:ankit_l@ce.iitr.ac.in"
              linkedIn="https://in.linkedin.com/in/ankit-lal-b68a9b24a"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard
              studImg={Aryan}
              name="Aryan Raj"
              pos="Overall Co-ordinator for Finance "
              email="Email: aryan_r1@ece.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/aryan-raj-097615257"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard
              studImg={Abhishank}
              name="Abhishank Saxena"
              pos="Initiative Head(Agriculture, Education, Water-Waste)"
              email="Email: Kunwar_as@ch.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/abhishank-saxena-5438ab2a2"
            />
            <br />
          </div>
        </Row>
        <Row>
          <div className="col-lg-5 d-flex justify-content-center mx-auto">
            <StudentIdentityCard
              studImg={Jagriti}
              name="Jagriti Shukla"
              pos="Initiative Head(SHGs)"
              email="Email:jagriti_s@ece.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/jagriti-shukla-628182250"
            />
            <br />
          </div>
        </Row>

               <Row>
          <h1 className="text-center headingStudent1 my-5">Village Team</h1>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
          <StudentIdentityCard
              studImg={Sandeep}
              name="Sandeep Roy"
              pos="Village Co-ordinator"
              village="Beladi"
              email="Email: sandeep_r@ce.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/sandeep-roy-206964283"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
          <StudentIdentityCard
              studImg={Destiny}
              name="Destiny Sharma"
              pos="Village Co-ordinator"
              village="Beladi"
              email="Email: destiny_s@mt.iitr.ac.in"
              linkedIn="https://uba.iitr.ac.in/www.linkedin.com/in/destiny-sharma-a4a65b25a"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
          <StudentIdentityCard
              studImg={Nitin}
              name="Nitin"
              pos="Village Co-ordinator"
              village="Gopalpur"
              email="Email:  nitin@cy.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/nitin-kumar-4479a4257"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard
              studImg={Ishika}
              name="Ishika Chouhan"
              pos="Village Co-ordinator"
              village="Gopalpur"
              email="Email: ishika_c@me.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/ishika-chouhan-6ba74b260/"
            />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
          <StudentIdentityCard
              studImg={ManishR}
              name="Manish Ranjan"
              pos="Village Co-ordinator"
              village="Rithaura Grunt"
              email="Email:  manish_r@ce.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/manish-ranjan-ba286a257"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
          <StudentIdentityCard
              studImg={Radhika}
              name="Radhika Verma"
              pos="Village Co-ordinator"
              village="Rithaura Grunt"
              email="Email: radhika_v@me.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/radhika-verma-444259264"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
          <StudentIdentityCard
              studImg={Sumukh}
              name="Sumukh Shrivas"
              pos="Village Co-ordinator"
              village="Meerpur"
              email="Email: sumukh_s@me.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/sumukh-shrivas-065537209"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
          <StudentIdentityCard
              studImg={Gaurvi}
              name="Gaurvi"
              pos="Village Co-ordinator"
              village="Meerpur"
              email="Email: gaurvi@es.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/gaurvi-b1a5a7261"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
          <StudentIdentityCard
              studImg={Harshita}
              name="Harshita Gill"
              pos="Village Co-ordinator"
              village="Puranpur"
              email="Email:  harshita_g@ce.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/harshita-gill-275208251"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
          <StudentIdentityCard
              studImg={Manish}
              name="Manish Meena"
              pos="Village Co-ordinator"
              village="Puranpur"
              email="Email: manish_km@ee.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/manish-meena-36aa46325"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard
              studImg={Nancy}
              name="Nancy Chouksey"
              pos="Village Co-ordinator"
              village="Puranpur"
              email="Email:  nancy_c@ece.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/nancy-chouksey-319661271"
            />
            <br />
          </div>
        </Row>
        <br />
        <br />
        <center><h2>Be the change <span className="Heart"><BsFillHeartFill /></span> <strong>You wish to see</strong>.</h2></center>
        <br />
        <br />
        </Container>
    </>
      
  );
  
};