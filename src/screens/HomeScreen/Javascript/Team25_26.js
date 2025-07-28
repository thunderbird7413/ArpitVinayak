import React from "react";
import "../css/StudentTeam.css";
import anant from "../../../Images/StudentTeam/anantshukla.jpg";
import muskanmimrot from "../../../Images/StudentTeam/muskanmimrot.jpg";
import rohankumar from "../../../Images/StudentTeam/rohankumar.jpg";
import manisha from "../../../Images/StudentTeam/manisha.jpg";
import sarthakkesari from "../../../Images/StudentTeam/sarthakkesari.jpg";
import chestatiwari from "../../../Images/StudentTeam/chestatiwari.jpg";
import garvagarwal from "../../../Images/StudentTeam/garvagarwal.jpeg";
import snehakumari from "../../../Images/StudentTeam/snehakumari.jpg";
import vibha from "../../../Images/StudentTeam/vibha.jpg";
import kumkum from "../../../Images/StudentTeam/kumkum.jpg";
import adarshkumar from "../../../Images/StudentTeam/adarshkumar.jpg";
import vidhijain from "../../../Images/StudentTeam/vidhijain.jpg";
import akshatsingh from "../../../Images/StudentTeam/akshatsingh.jpeg";
import shiv from "../../../Images/StudentTeam/shiv.jpg";
import payal from "../../../Images/StudentTeam/payal.jpg";
import nimesh from "../../../Images/StudentTeam/nimesh.jpeg";
import shrawani from "../../../Images/StudentTeam/shrawani.jpg";
import srujan from "../../../Images/StudentTeam/srujan.jpg";
import anamikapatel from "../../../Images/StudentTeam/anamikapatel.jpeg";
import priyanshuchauhan from "../../../Images/StudentTeam/priyanshuchauhan.jpg";
import { Row, Container } from "react-bootstrap";
import { StudentIdentityCard1 } from "../../../components/Javascript/StudentIdentityCard1";
import { BsFillHeartFill } from "react-icons/bs";
export const Team25_26 = () => {
  return (
    <>
      <Container style={{ background: "#f7f8f9" }}>
        <h1 className="text-center headingStudent1 my-5">
          {/* Central Team 2025-26 */}
          Central Team 2025-26
        </h1>
        <Row>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={shiv}
              name="Shiv Prakash Vishwari"
              pos="Overall Team Co-ordinator "
              Email="shiv_pv@ch.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/shiv-prakash-vishwari-b83747282?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={akshatsingh}
              name="Akshat Singh "
              pos="Overall Student Co-ordinator "
              Email="akshat_s@ce.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/akshat-singh-763448284/"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={manisha}
              name=" Manisha "
              pos="Overall Co-ordinator for media and Public Relations "
              Email="manisha@ph.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/manisha-kumari-378279280"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={payal}
              name="Payal"
              pos="Overall Documentation Co-ordinator "
              Email="payal@ce.iitr.ac.in"
              // village="Meerpur"
              linkedIn="https://www.linkedin.com/in/payal2411?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={anant}
              name="Anant Shukla"
              pos="Overall Finance Co-ordinator "
              Email="anant_s@ce.iitr.ac.in"
              // village="Meerpur"
              linkedIn="https://www.linkedin.com/in/anantastic"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={rohankumar}
              name="Roman Kumar "
              pos="Initiative Head(Agriculture & Sanitation) "
              Email="roman_k@me.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/roman-kumar-170228289?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={garvagarwal}
              name="Garv Agarwal"
              pos="Initiative Head(Education) "
              Email="garv_a@ch.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/garv-agarwal-782122291?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={snehakumari}
              name="Sneha Kumari"
              pos="Initiative Head(SHGs) "
              Email="sneha_k@ch.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/sneha-kumari-a143872a7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            />
            <br />
          </div>
          <div className="flex justify-center " style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={chestatiwari}
              name="Chesta Tiwari "
              pos="Initiative Head(SHGs)"
              Email="chesta_t@es.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/chesta-tiwari-b85051283?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            />
            <br />
          </div>

          <h1 className="text-center headingStudent1 my-5">Village Team</h1>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={nimesh}
              name="Nimesh"
              pos="Village Co-ordinator"
              village="Beladi"
              Email="nimesh@ee.iitr.ac.in"
              // linkedIn="https://www.linkedin.com/in/sagar-gupta-86073619b/"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={vibha}
              name="Vibha "
              pos="Village Co-ordinator"
              village="Beladi"
              Email="vibha@ch.iitr.ac.in"
              linkedIn="hhttps://www.linkedin.com/in/vibha-duberwal-3bb6262b7/"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={sarthakkesari}
              name="Sarthak Keshari"
              pos="Village Co-ordinator"
              village="Gopalpur"
              Email="sarthak_k@ce.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/sarthak-keshari-815550287?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={kumkum}
              name="Kumkum "
              pos="Village Co-ordinator"
              Email="kumkum@ce.iitr.ac.in"
              village="Gopalpur"
              // linkedIn="https://www.linkedin.com/in/ankit-babu-86a35619b/"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={shrawani}
              name="Shrawani Raut "
              pos="Village Co-ordinator"
              village="Meerpur"
              Email="shrawani_mr@ch.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/shrawani-raut-9646042b0?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={srujan}
              name="Srujan Pasare"
              pos="Village Co-ordinator"
              village="Meerpur"
              Email="srujan_sp@hs.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/srujan-pasare-ab63502b2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={anamikapatel}
              name="Anamika Patel"
              pos="Village Co-ordinator"
              Email="anamika_p@ph.iitr.ac.in"
              village="Meerpur"
              linkedIn="http://linkedin.com/in/anamika-patel-aa7030295"
            />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={adarshkumar}
              name="Adarsh Kumar  "
              pos="Village Co-ordinator "
              Email="adarsh_k@me.iitr.ac.in"
              village="Rithaura-Grunt"
              // linkedIn="https://www.linkedin.com/in/akshat-singh-763448284/"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={vidhijain}
              name="Vidhi Jain"
              pos="Village Co-ordinator"
              village="Rithaura-Grunt"
              Email="vidhi_j@me.iitr.ac.in"
              linkedIn="www.linkedin.com/in/vidhi-jain-9282802a7"
            />
            <br />
          </div>
          <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={muskanmimrot}
              name="Muskan Mimrot "
              pos="Village Co-ordinator"
              Email="muskan_m@ce.iitr.ac.in"
              village="Puranpur"
              linkedIn="https://in.linkedin.com/in/muskan-mimrot-874181348"
            />
            <br />
          </div>
          <div className="flex justify-center " style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={priyanshuchauhan}
              name="Priyanshu Chauhan "
              pos="Village Co-ordinator"
              village="Puranpur"
              Email="priyanshu_c@ma.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/priyanshu-chauhan-7bb68b1b0/?originalSubdomain=in"
            />
            <br />
          </div>
          {/* <div className="col-lg-5" style={{ marginLeft: "auto" }}>
            <StudentIdentityCard1
              studImg={AYUSH}
              name="Ayush Kumar"
              pos="Village Co-ordinator"
              village="Chharba"
              Email="vibha@ch.iitr.ac.in"
              linkedIn="https://www.linkedin.com/in/"
            />
            <br />
          </div> */}
        </Row>
        <br />
        <br />
        <center>
          <h2>
            Be the change{" "}
            <span className="Heart">
              <BsFillHeartFill />
            </span>{" "}
            <strong>You wish to see</strong>.
          </h2>
        </center>
        <br />
        <br />
      </Container>
    </>
  );
};