import { useState } from 'react';

export default function Header() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isPagesDropdownOpen, setIsPagesDropdownOpen] = useState(false);

  return (
    <header 
      role="banner" 
      style={{
        paddingBottom: '24px',
        paddingTop: '24px',
        position: 'relative',
        width: '100%',
        zIndex: 1000
      }}
    >
      <div 
        style={{
          marginLeft: 'auto',
          marginRight: 'auto',
          maxWidth: '1272px',
          paddingLeft: '24px',
          paddingRight: '24px'
        }}
      >
        <div 
          style={{
            alignItems: 'center',
            display: 'flex',
            gap: '32px',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ maxWidth: '140px' }}>
            <a 
              aria-current="page" 
              href="#" 
              style={{
                borderColor: 'rgb(16, 10, 62)',
                color: 'rgb(16, 10, 62)',
                cursor: 'pointer',
                display: 'inline-block',
                maxWidth: '100%',
                outlineColor: 'rgb(16, 10, 62)',
                textDecoration: 'underline solid rgb(16, 10, 62)',
                textDecorationColor: 'rgb(16, 10, 62)',
                textDecorationLine: 'underline',
                textEmphasisColor: 'rgb(16, 10, 62)',
                transitionDuration: '0.3s',
                transitionProperty: 'transform'
              }}
            >
              <img 
                alt="Header Logo - Gummie Webflow Template" 
                src="https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a25cedc68e0ac9b777aa9e_header-logo-gummie-x-webflow-template.svg" 
                style={{
                  borderColor: 'rgb(16, 10, 62)',
                  color: 'rgb(16, 10, 62)',
                  cursor: 'pointer',
                  display: 'inline-block',
                  maxWidth: '100%',
                  outlineColor: 'rgb(16, 10, 62)',
                  overflowClipMargin: 'content-box',
                  overflowX: 'clip',
                  overflowY: 'clip',
                  textDecorationColor: 'rgb(16, 10, 62)',
                  textEmphasisColor: 'rgb(16, 10, 62)',
                  verticalAlign: 'middle'
                }}
              />
            </a>
          </div>
          
          <div 
            style={{
              alignItems: 'center',
              display: 'flex',
              gap: '24px'
            }}
          >
            <nav 
              role="navigation" 
              style={{
                float: 'right',
                position: 'relative'
              }}
            >
              <ul 
                role="list" 
                style={{
                  alignItems: 'center',
                  display: 'flex',
                  gap: '24px'
                }}
              >
                <li style={{ display: 'list-item', textAlign: 'left' }}>
                  <a 
                    aria-current="page" 
                    href="#" 
                    style={{
                      borderColor: 'rgb(16, 10, 62)',
                      color: 'rgb(16, 10, 62)',
                      cursor: 'pointer',
                      display: 'flex',
                      gap: '8px',
                      lineHeight: '22.5px',
                      maxWidth: '100%',
                      outlineColor: 'rgb(16, 10, 62)',
                      textAlign: 'left',
                      textDecorationColor: 'rgb(16, 10, 62)',
                      textEmphasisColor: 'rgb(16, 10, 62)',
                      transitionDuration: '0.3s',
                      transitionProperty: 'color'
                    }}
                  >
                    <div 
                      style={{
                        borderColor: 'rgb(16, 10, 62)',
                        color: 'rgb(16, 10, 62)',
                        cursor: 'pointer',
                        lineHeight: '22.5px',
                        outlineColor: 'rgb(16, 10, 62)',
                        textAlign: 'left',
                        textDecorationColor: 'rgb(16, 10, 62)',
                        textEmphasisColor: 'rgb(16, 10, 62)'
                      }}
                    >
                      Home
                    </div>
                  </a>
                </li>
                
                <li style={{ display: 'list-item', textAlign: 'left' }}>
                  <a 
                    href="#" 
                    style={{
                      borderColor: 'rgb(16, 10, 62)',
                      color: 'rgb(16, 10, 62)',
                      cursor: 'pointer',
                      display: 'flex',
                      gap: '8px',
                      lineHeight: '22.5px',
                      maxWidth: '100%',
                      outlineColor: 'rgb(16, 10, 62)',
                      textAlign: 'left',
                      textDecorationColor: 'rgb(16, 10, 62)',
                      textEmphasisColor: 'rgb(16, 10, 62)',
                      transitionDuration: '0.3s',
                      transitionProperty: 'color'
                    }}
                  >
                    <div 
                      style={{
                        borderColor: 'rgb(16, 10, 62)',
                        color: 'rgb(16, 10, 62)',
                        cursor: 'pointer',
                        lineHeight: '22.5px',
                        outlineColor: 'rgb(16, 10, 62)',
                        textAlign: 'left',
                        textDecorationColor: 'rgb(16, 10, 62)',
                        textEmphasisColor: 'rgb(16, 10, 62)'
                      }}
                    >
                      About
                    </div>
                  </a>
                </li>
                
                <li style={{ display: 'list-item', textAlign: 'left' }}>
                  <div 
                    style={{
                      display: 'inline-block',
                      marginLeft: 'auto',
                      marginRight: 'auto',
                      maxWidth: '1272px',
                      position: 'relative',
                      textAlign: 'left',
                      zIndex: 900
                    }}
                  >
                    <div 
                      aria-controls="w-dropdown-list-0" 
                      aria-haspopup="menu" 
                      aria-expanded={isPagesDropdownOpen} 
                      role="button" 
                      tabIndex={0} 
                      onClick={() => setIsPagesDropdownOpen(!isPagesDropdownOpen)}
                      style={{
                        alignItems: 'center',
                        borderColor: 'rgb(25, 33, 61)',
                        color: 'rgb(25, 33, 61)',
                        cursor: 'pointer',
                        display: 'flex',
                        gap: '4px',
                        lineHeight: '22.5px',
                        marginLeft: 'auto',
                        marginRight: 'auto',
                        outlineColor: 'rgb(25, 33, 61)',
                        position: 'relative',
                        textAlign: 'left',
                        textDecorationColor: 'rgb(25, 33, 61)',
                        textEmphasisColor: 'rgb(25, 33, 61)',
                        textWrap: 'nowrap',
                        userSelect: 'none',
                        verticalAlign: 'top',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      <div 
                        style={{
                          borderColor: 'rgb(25, 33, 61)',
                          color: 'rgb(25, 33, 61)',
                          cursor: 'pointer',
                          lineHeight: '22.5px',
                          outlineColor: 'rgb(25, 33, 61)',
                          textAlign: 'left',
                          textDecorationColor: 'rgb(25, 33, 61)',
                          textEmphasisColor: 'rgb(25, 33, 61)',
                          textWrap: 'nowrap',
                          userSelect: 'none',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        Pages
                      </div>
                      <div 
                        style={{
                          alignItems: 'center',
                          borderColor: 'rgb(25, 33, 61)',
                          color: 'rgb(25, 33, 61)',
                          cursor: 'pointer',
                          display: 'flex',
                          fontFamily: '"icon rounded", sans-serif',
                          justifyContent: 'center',
                          lineHeight: '22.5px',
                          outlineColor: 'rgb(25, 33, 61)',
                          textAlign: 'left',
                          textDecorationColor: 'rgb(25, 33, 61)',
                          textEmphasisColor: 'rgb(25, 33, 61)',
                          textWrap: 'nowrap',
                          transformStyle: 'preserve-3d',
                          userSelect: 'none',
                          whiteSpace: 'nowrap',
                          transform: 'matrix(1, 0, 0, 1, 0, 0)'
                        }}
                      >
                        ▼
                      </div>
                    </div>
                    
                    {/* Dropdown Menu */}
                    {isPagesDropdownOpen && (
                      <nav 
                        aria-labelledby="w-dropdown-toggle-0" 
                        style={{
                          display: 'block',
                          height: 'auto',
                          minWidth: '100%',
                          opacity: 1,
                          overflowX: 'visible',
                          overflowY: 'visible',
                          position: 'absolute',
                          textAlign: 'left'
                        }}
                      >
                        <div 
                          style={{
                            backgroundColor: 'rgb(255, 255, 255)',
                            borderBottom: '1px solid rgb(234, 234, 242)',
                            borderBottomLeftRadius: '24px',
                            borderBottomRightRadius: '24px',
                            borderBottomStyle: 'solid',
                            borderBottomWidth: '1px',
                            borderColor: 'rgb(234, 234, 242)',
                            borderLeft: '1px solid rgb(234, 234, 242)',
                            borderLeftStyle: 'solid',
                            borderLeftWidth: '1px',
                            borderRadius: '24px',
                            borderRight: '1px solid rgb(234, 234, 242)',
                            borderRightStyle: 'solid',
                            borderRightWidth: '1px',
                            borderStyle: 'solid',
                            borderTop: '1px solid rgb(234, 234, 242)',
                            borderTopLeftRadius: '24px',
                            borderTopRightRadius: '24px',
                            borderTopStyle: 'solid',
                            borderTopWidth: '1px',
                            borderWidth: '1px',
                            marginTop: '16px',
                            minWidth: '600px',
                            paddingBottom: '32px',
                            paddingLeft: '32px',
                            paddingRight: '32px',
                            paddingTop: '32px',
                            textAlign: 'left',
                            transformStyle: 'preserve-3d'
                          }}
                        >
                          <div 
                            style={{
                              alignItems: 'start',
                              display: 'grid',
                              gap: '32px',
                              gridTemplate: 'auto auto auto',
                              gridTemplateRows: 'auto',
                              textAlign: 'left'
                            }}
                          >
                            <div style={{ gridArea: 'span 1 span 1', textAlign: 'left' }}>
                              <div 
                                style={{
                                  borderColor: 'rgb(16, 10, 62)',
                                  color: 'rgb(16, 10, 62)',
                                  lineHeight: '20.07px',
                                  marginBottom: '16px',
                                  outlineColor: 'rgb(16, 10, 62)',
                                  textAlign: 'left',
                                  textDecorationColor: 'rgb(16, 10, 62)',
                                  textEmphasisColor: 'rgb(16, 10, 62)'
                                }}
                              >
                                Main pages
                              </div>
                              <div 
                                style={{
                                  alignItems: 'start',
                                  display: 'grid',
                                  gap: '32px',
                                  gridTemplate: 'auto 1fr 1fr',
                                  gridTemplateRows: 'auto',
                                  textAlign: 'left'
                                }}
                              >
                                <div 
                                  style={{
                                    display: 'grid',
                                    gap: '16px',
                                    gridTemplate: 'auto 1fr',
                                    gridTemplateRows: 'auto',
                                    justifyItems: 'start',
                                    textAlign: 'left'
                                  }}
                                >
                                  {['Preview', 'Home V1', 'Home V2', 'Home V3', 'About', 'Contact V1', 'Contact V2', 'Contact V3'].map((item, index) => (
                                    <a 
                                      key={index}
                                      tabIndex={0} 
                                      href="#" 
                                      style={{
                                        cursor: 'pointer',
                                        fontSize: '16px',
                                        gridArea: 'span 1 span 1',
                                        lineHeight: '20px',
                                        textAlign: 'left',
                                        transitionDuration: '0.3s',
                                        transitionProperty: 'color'
                                      }}
                                    >
                                      {item}
                                    </a>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </nav>
                    )}
                  </div>
                </li>
              </ul>
            </nav>
            
            {/* Cart Section */}
            <div style={{ position: 'relative' }}>
              <a 
                role="button" 
                aria-haspopup="dialog" 
                aria-label="Open empty cart" 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  setIsCartOpen(!isCartOpen);
                }}
                style={{
                  alignItems: 'center',
                  borderColor: 'rgb(16, 10, 62)',
                  color: 'rgb(16, 10, 62)',
                  cursor: 'pointer',
                  display: 'flex',
                  lineHeight: '22.5px',
                  maxWidth: '100%',
                  outlineColor: 'rgb(16, 10, 62)',
                  textDecorationColor: 'rgb(16, 10, 62)',
                  textEmphasisColor: 'rgb(16, 10, 62)',
                  textWrap: 'nowrap',
                  transitionDuration: '0.3s',
                  transitionProperty: 'none',
                  whiteSpace: 'nowrap'
                }}
              >
                <div 
                  style={{
                    borderColor: 'rgb(16, 10, 62)',
                    color: 'rgb(16, 10, 62)',
                    cursor: 'pointer',
                    lineHeight: '22.5px',
                    maxWidth: '100%',
                    outlineColor: 'rgb(16, 10, 62)',
                    textDecorationColor: 'rgb(16, 10, 62)',
                    textEmphasisColor: 'rgb(16, 10, 62)',
                    textWrap: 'nowrap',
                    whiteSpace: 'nowrap'
                  }}
                >
                  Cart (
                </div>
                <div 
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0)',
                    borderBottomLeftRadius: '9px',
                    borderBottomRightRadius: '9px',
                    borderColor: 'rgb(16, 10, 62)',
                    borderRadius: '9px',
                    borderTopLeftRadius: '9px',
                    borderTopRightRadius: '9px',
                    color: 'rgb(16, 10, 62)',
                    cursor: 'pointer',
                    lineHeight: '22.5px',
                    outlineColor: 'rgb(16, 10, 62)',
                    textAlign: 'center',
                    textDecorationColor: 'rgb(16, 10, 62)',
                    textEmphasisColor: 'rgb(16, 10, 62)',
                    textWrap: 'nowrap',
                    whiteSpace: 'nowrap'
                  }}
                >
                  0
                </div>
                <div 
                  style={{
                    borderColor: 'rgb(16, 10, 62)',
                    color: 'rgb(16, 10, 62)',
                    cursor: 'pointer',
                    lineHeight: '22.5px',
                    maxWidth: '100%',
                    outlineColor: 'rgb(16, 10, 62)',
                    textDecorationColor: 'rgb(16, 10, 62)',
                    textEmphasisColor: 'rgb(16, 10, 62)',
                    textWrap: 'nowrap',
                    whiteSpace: 'nowrap'
                  }}
                >
                  )
                </div>
              </a>
            </div>
            
            {/* Order Now Button */}
            <div>
              <a 
                href="#" 
                style={{
                  alignItems: 'center',
                  backgroundColor: 'rgb(129, 134, 255)',
                  borderBottom: '1px solid rgb(129, 134, 255)',
                  borderBottomLeftRadius: '300px',
                  borderBottomRightRadius: '300px',
                  borderBottomStyle: 'solid',
                  borderBottomWidth: '1px',
                  borderColor: 'rgb(129, 134, 255)',
                  borderLeft: '1px solid rgb(129, 134, 255)',
                  borderLeftStyle: 'solid',
                  borderLeftWidth: '1px',
                  borderRadius: '300px',
                  borderRight: '1px solid rgb(129, 134, 255)',
                  borderRightStyle: 'solid',
                  borderRightWidth: '1px',
                  borderStyle: 'solid',
                  borderTop: '1px solid rgb(129, 134, 255)',
                  borderTopLeftRadius: '300px',
                  borderTopRightRadius: '300px',
                  borderTopStyle: 'solid',
                  borderTopWidth: '1px',
                  borderWidth: '1px',
                  color: 'rgb(255, 255, 255)',
                  cursor: 'pointer',
                  display: 'flex',
                  gap: '8px',
                  justifyContent: 'center',
                  lineHeight: '22.5px',
                  maxWidth: '100%',
                  minHeight: '48px',
                  outlineColor: 'rgb(255, 255, 255)',
                  paddingBottom: '12px',
                  paddingLeft: '40px',
                  paddingRight: '40px',
                  paddingTop: '12px',
                  textAlign: 'center',
                  textDecorationColor: 'rgb(255, 255, 255)',
                  textEmphasisColor: 'rgb(255, 255, 255)',
                  transformStyle: 'preserve-3d',
                  transitionDuration: '0.3s',
                  transitionProperty: 'transform'
                }}
              >
                <div 
                  style={{
                    borderColor: 'rgb(255, 255, 255)',
                    color: 'rgb(255, 255, 255)',
                    cursor: 'pointer',
                    lineHeight: '22.5px',
                    marginTop: '2px',
                    outlineColor: 'rgb(255, 255, 255)',
                    textAlign: 'center',
                    textDecorationColor: 'rgb(255, 255, 255)',
                    textEmphasisColor: 'rgb(255, 255, 255)'
                  }}
                >
                  Order now
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
