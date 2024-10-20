import React, { Fragment, useRef } from "react";
import Container, { Box, Button, Typography } from "@mui/material";
import Video from "@/components/features/Video";
import Bullet from "@/components/features/Bullet";
import { Bullet1Svg, Bullet2Svg, Bullet3Svg } from "@/assets/svg/bullets";
import Footer from "@/components/features/Footer";
import Menu from "@/components/features/Menu";

interface Props {
  id: string;
  pos?: "right" | "left" | "center";
}

const data = {
  desc: "Diginnovain offers AI-based solutions designed to unlock the power of data insight without the complexities of traditional methods. Our tool breaks down the barriers of technical know-how, ensuring you easily leverage data-driven decisions based on the comprehensive potential of data to deliver a strategic advantage.",
  bullets: [
    {
      title:
        "Data Extraction: Our advanced algorithms swiftly gather data from websites, removing the need for manual extraction",
      icon: Bullet1Svg,
    },
    {
      title:
        "Structuring: We organize the extracted data into a clear and comprehensible format, ready for analysis",
      icon: Bullet2Svg,
    },
    {
      title:
        "Automation: Sit back and relax as our automated processes handle the heavy lifting, delivering structured data directly to your fingertips.",
      icon: Bullet3Svg,
    },
  ],
};

const Product: React.FC<Props> = ({ pos, id }) => {


        const containerRef = useRef(null);
      
       

  return (
    <section id={id}>
      <Box
        sx={{
          backgroundColor: "#1b1f2e",
          fontFamily: "Ubuntu,Arial,sans-serif",
          height: "3300px",
        }}
      >
        <Box
          sx={{
            width: "1349px",
            height: "600px",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: "180px",
              left: "174.5px",
              width: "600px",
            }}
          >
            <Typography
              sx={{
                color: "white",
                fontSize: "80px",
                lineHeight: "72px",
                fontWeight: 700,
              }}
            >
              English Testing faster, easier and bias-free
            </Typography>
          </Box>
          <Box>
            <Box
              sx={{
                position: "absolute",
                top: "190px",
                left: "804.5px",
                width: "400px",
              }}
            >
              <Typography
                sx={{
                  fontWeight: "300",
                  fontSize: "26px",
                  lineHeight: "36px",
                  color: "white",
                  display: "inline-block",
                }}
                component={"p"}
              >
                Simplify{" "}
                <Typography
                  sx={{
                    fontWeight: "300",
                    fontSize: "26px",
                    lineHeight: "36px",
                    color: "white",
                    backgroundColor: "#9d3df9",
                    display: "inline-block",
                  }}
                >
                  spoken and written
                </Typography>{" "}
                English proficiency assessment test for your company
              </Typography>
            </Box>
            <Box>
              <Button
                variant="contained"
                sx={{
                  top: " 326px",
                  left: "804.5px",
                  width: "230px",
                  height: "55px",
                  position: "absolute",
                  fontSize: "18px",
                  lineHeight: "1.4px",
                  fontWeight: 600,
                  borderWidth: "2px",
                  borderRadius: "10px",
                  backgroundColor: "white",
                  color: "black",
                  fontFamily: "Ubuntu,Arial,sans-serif",
                  "&:hover": {
                    backgroundColor: "#9d3df9",
                    color: "white",
                  },
                }}
              >
                Get Free Trial
              </Button>
              <Button
                variant="outlined"
                sx={{
                  color: "white",
                  borderColor: "white",
                  fontFamily: "Ubuntu,Arial,sans-serif",
                  fontSize: "18px",
                  position: "absolute",
                  top: "326px",
                  left: "1054.5px",
                  height: "55px",
                  "&:hover": {
                    backgroundColor: "#9d3df9",
                    borderColor: "#9d3df9",
                  },
                }}
              >
                Contact Sales
              </Button>
            </Box>
          </Box>
          <Box
            sx={{
              overflow: "clip",
              overflowClipMargin: "content-box",
              backgroundPosition: "center center",
              borderColor: "transparent",
              borderStyle: " solid",
              display: "table",
              verticalAlign: "center",
              position: "fixed",
              top: "500px",
              left: "700px",
              width: "inherit",
              height: "inherit",
            }}
          >
            <img
              data-original="https://static.tildacdn.net/tild6339-3062-4930-b138-356565336536/arrows-down.svg"
              alt="error"
              src="https://static.tildacdn.net/tild6339-3062-4930-b138-356565336536/arrows-down.svg"
            />
          </Box>
        </Box>
        <Box
          sx={{
            position: "absolute",
            width: "900px",
            left: "250px",
            top: "600px",
            height: "500px",
            display: "table",
            borderRadius: "20px",
            backgroundColor: "#262b3d",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: "134px",
              left: "70px",
              width: "420px",
              color: "white",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Ubuntu,Arial,sans-serif",
                lineHeight: "40px",
                fontSize: "26px",
              }}
            >
              AI-powered language platform for accurate and detailed assessment
              of speaking and writing skills. Make data-driven decisions about
              hiring, promoting and educating your team.
            </Typography>
          </Box>
          <Box
            sx={{
              position: "absolute",
              left: "500px",
              top: "80px",
              width: "400px",
            }}
          >
            <img
              src="https://optim.tildacdn.net/tild3534-3136-4563-b265-626465653535/-/resize/480x/-/format/webp/assessment_business.png"
              alt=""
            />
          </Box>
        </Box>
        <Box sx={{
          position:'relative'
        }}>
          <Box sx={{
            position:'absolute',
            top:'490px',
            left:'250px'
          }}>
            <Typography sx={
              {
                color:"white",
                fontSize:'44px',
                fontWeight:'bold'
              }
            }>How does it work?</Typography>
            <Typography sx={{
              color:'white',
              fontSize:'24px'
            }}>Three simple steps to set up SmallTalk2Me</Typography>
          </Box>
          <Box sx={{
            marginTop:'60px',
            display:'flex',
            justifyContent:'center',
            alignItems:'center',
            position:'absolute',
            top:'550px',
            gap:'40px',
            left:'250px'
          }}>
            <Box sx={{
                backgroundColor:'#262B3D',
                maxWidth:'500px',
                borderRadius:'20px',
                padding:'60px',
                
            
              }}>
              <Box sx={{
                display:'flex',
                alignItems:'center',
                gap:'20px'
              }}>
                <Box sx={{
                  backgroundColor:'white',
                  height:'50px',
                  width:'50px',
                  borderRadius:'100%',
                  display:'flex',
                  alignItems:'center',
                  justifyContent:'center',
                  color:'#1b1f2e',
                  fontSize:'30px',
                  fontWeight:'bold'
                }}>1</Box>
                <Typography sx={{
                  fontSize:'32px',
                  color:'white',
                  fontWeight:'bold'
                }}>Choose a test</Typography>
              </Box>
              <Box sx={{
                marginBlock:'20px',
                color:'white',
                fontSize:'24px'
              }}>
                Choose to test speaking skills or writing skills, or both, or
                design a custom branded test to fit your company's needs. When
                the test is ready, send it to the candidates.
              </Box>
            </Box>
            <Box sx={{
              maxWidth:'240px'
            }}>
              <img
                src="https://static.tildacdn.net/tild6233-3963-4662-b765-303332376236/online-library.png"
                alt=""
              />
            </Box>
          </Box>
          <Box>
            <Box sx={{
              display:'flex',
              justifyContent:'center',
              alignItems:'center',
              flexWrap:'wrap',
              position:'absolute',
              top:'1000px',
              gap:'100px',
              left:'250px',
            }}>
            <Box sx={{
              maxWidth:'240px'
            }}>
              <img
                src="https://optim.tildacdn.net/tild6165-3936-4232-a161-653166326163/-/resize/264x/-/format/webp/online-test.png"
                alt=""
              />
            </Box>
              <Box sx={{
                backgroundColor:'#262B3D',
                maxWidth:'500px',
                borderRadius:'20px',
                padding:'60px',
                marginTop:'60px',
            
              }}>
                
                <Box sx={{
                display:'flex',
                alignItems:'center',
                gap:'20px'
              }}>
               
                <Box sx={{
                  backgroundColor:'white',
                  height:'50px',
                  width:'88px',
                  borderRadius:'100%',
                  display:'flex',
                  alignItems:'center',
                  justifyContent:'center',
                  color:'#1b1f2e',
                  fontSize:'30px',
                  fontWeight:'bold'
                }}>2</Box>
                <Typography  sx={{
                  fontSize:'32px',
                  color:'white',
                  fontWeight:'bold'
                }} >Candidates complete the test remotely</Typography>
                </Box>
                
              
              <Box sx={{
                marginBlock:'20px',
                color:'white',
                fontSize:'24px'
              }}>
              They can take the English fluency assessment test anytime and anywhere using their computer or mobile phone to record their answers.
              </Box>
            </Box>
            </Box>
          </Box>
          <Box sx={{
              display:'flex',
              justifyContent:'center',
              alignItems:'center',
              flexWrap:'wrap',
              position:'absolute',
              top:'1550px',
              gap:'100px',
              left:'200px',
            }}>
            <Box sx={{
                backgroundColor:'#262B3D',
                maxWidth:'500px',
                borderRadius:'20px',
                padding:'60px',
                marginTop:'60px',
            
              }}>
              <Box sx={{
                display:'flex',
                alignItems:'center',
                gap:'20px'
              }}>
                <Box sx={{
                  backgroundColor:'white',
                  height:'50px',
                  width:'58px',
                  borderRadius:'100%',
                  display:'flex',
                  alignItems:'center',
                  justifyContent:'center',
                  color:'#1b1f2e',
                  fontSize:'30px',
                  fontWeight:'bold'
                }}>3</Box>
                <Typography sx={{
                  fontSize:'32px',
                  color:'white',
                  fontWeight:'bold'
                }}>Get the results </Typography>
              </Box>
              <Box sx={{
                marginBlock:'20px',
                color:'white',
                fontSize:'24px'
              }}>
              After a candidate completes the test, you get the results instantly. See the CEFR level and language proficiency profile for each candidate. You can then select the best candidate to fit your needs.
              </Box>
            </Box>
            <Box sx={{
              maxWidth:'400px'
            }}>
              <img
                src="https://optim.tildacdn.net/tild3239-6634-4962-b561-613436323033/-/resize/480x/-/format/webp/steps-3-image5af4ba5.png"
                alt=""
              />
            </Box>
          </Box>
          <Box  sx={{
              display:'flex',
              justifyContent:'center',
              alignItems:'center',
              flexWrap:'wrap',
              position:'absolute',
              top:'2050px',
              gap:'100px',
              left:'225px',
              marginBottom:'500px'
            }}>
            <Box sx={{
              maxWidth:'220px'
            }}>
              <img
                src="https://optim.tildacdn.net/tild3735-3462-4564-b631-396634323438/-/resize/264x/-/format/webp/api.png"
                alt=""
              />
            </Box>
            <Box sx={{
                backgroundColor:'#262B3D',
                maxWidth:'500px',
                borderRadius:'20px',
                padding:'60px',
                marginTop:'60px',
            
              }}>
              <Box  sx={{
                display:'flex',
                alignItems:'center',
                gap:'20px'
              }}>
                <Box sx={{
                  backgroundColor:'white',
                  height:'50px',
                  width:'88px',
                  borderRadius:'100%',
                  display:'flex',
                  alignItems:'center',
                  justifyContent:'center',
                  color:'#1b1f2e',
                  fontSize:'30px',
                  fontWeight:'bold'
                }}>4</Box>
                <Typography sx={{
                  fontSize:'32px',
                  color:'white',
                  fontWeight:'bold'
                }}>Automate your testing process</Typography>
              </Box>
              <Box sx={{
                marginBlock:'20px',
                color:'white',
                fontSize:'24px'
              }}>
              Our web-cloud platform makes it easy for you to request tests and view results. Alternatively, you can integrate SmallTalk with your own system using our API.
              </Box>
            </Box>
            </Box>
          </Box>
        </Box>
    </section>
  );
};

export default Product;
