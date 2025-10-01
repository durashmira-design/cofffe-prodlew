export default function TopBanner() {
  return (
    <div 
      style={{
        backgroundColor: 'rgb(16, 10, 62)',
        borderColor: 'rgb(255, 255, 255)',
        color: 'rgb(255, 255, 255)',
        outlineColor: 'rgb(255, 255, 255)',
        overflowX: 'hidden',
        overflowY: 'hidden',
        position: 'relative',
        textDecorationColor: 'rgb(255, 255, 255)',
        textEmphasisColor: 'rgb(255, 255, 255)',
        width: '100%'
      }}
    >
      <div 
        style={{
          alignItems: 'center',
          borderColor: 'rgb(255, 255, 255)',
          color: 'rgb(255, 255, 255)',
          display: 'flex',
          flexShrink: 0,
          gap: '14px',
          justifyContent: 'center',
          outlineColor: 'rgb(255, 255, 255)',
          paddingBottom: '12px',
          paddingTop: '12px',
          textAlign: 'center',
          textDecorationColor: 'rgb(255, 255, 255)',
          textEmphasisColor: 'rgb(255, 255, 255)'
        }}
      >
        <div 
          style={{
            alignItems: 'center',
            borderColor: 'rgb(255, 255, 255)',
            color: 'rgb(255, 255, 255)',
            display: 'flex',
            justifyContent: 'flex-start',
            outlineColor: 'rgb(255, 255, 255)',
            textAlign: 'center',
            textDecorationColor: 'rgb(255, 255, 255)',
            textEmphasisColor: 'rgb(255, 255, 255)'
          }}
        >
          <div 
            style={{
              alignItems: 'center',
              borderColor: 'rgb(255, 255, 255)',
              color: 'rgb(255, 255, 255)',
              display: 'flex',
              justifyContent: 'flex-start',
              outlineColor: 'rgb(255, 255, 255)',
              textAlign: 'center',
              textDecorationColor: 'rgb(255, 255, 255)',
              textEmphasisColor: 'rgb(255, 255, 255)'
            }}
          >
            {/* Первый набор анимированных элементов */}
            <div 
              style={{
                alignItems: 'center',
                borderColor: 'rgb(255, 255, 255)',
                color: 'rgb(255, 255, 255)',
                display: 'flex',
                flexShrink: 0,
                gap: '24px',
                justifyContent: 'center',
                outlineColor: 'rgb(255, 255, 255)',
                textAlign: 'center',
                textDecorationColor: 'rgb(255, 255, 255)',
                textEmphasisColor: 'rgb(255, 255, 255)',
                transformStyle: 'preserve-3d',
                willChange: 'transform',
                transform: 'matrix(1, 0, 0, 1, -210.994, 0)',
                animation: 'scroll-left 20s linear infinite'
              }}
            >
              {[...Array(6)].map((_, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                  <div 
                    style={{
                      borderColor: 'rgb(255, 255, 255)',
                      color: 'rgb(255, 255, 255)',
                      outlineColor: 'rgb(255, 255, 255)',
                      textAlign: 'center',
                      textDecorationColor: 'rgb(255, 255, 255)',
                      textEmphasisColor: 'rgb(255, 255, 255)'
                    }}
                  >
                    Subscribe and save 15%
                  </div>
                  <div 
                    style={{
                      alignItems: 'center',
                      borderColor: 'rgb(255, 255, 255)',
                      color: 'rgb(255, 255, 255)',
                      display: 'flex',
                      height: '16px',
                      justifyContent: 'center',
                      marginTop: '-2px',
                      outlineColor: 'rgb(255, 255, 255)',
                      textAlign: 'center',
                      textDecorationColor: 'rgb(255, 255, 255)',
                      textEmphasisColor: 'rgb(255, 255, 255)',
                      width: '16px'
                    }}
                  >
                    <img 
                      loading="eager" 
                      alt="Star Icon - Gummie Webflow Template" 
                      src="https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a39dbde14c1564f7e403a4_star-icon-gummie-x-webflow-template.svg" 
                      style={{
                        borderColor: 'rgb(255, 255, 255)',
                        color: 'rgb(255, 255, 255)',
                        maxWidth: '100%',
                        outlineColor: 'rgb(255, 255, 255)',
                        overflowClipMargin: 'content-box',
                        overflowX: 'clip',
                        overflowY: 'clip',
                        textAlign: 'center',
                        textDecorationColor: 'rgb(255, 255, 255)',
                        textEmphasisColor: 'rgb(255, 255, 255)',
                        verticalAlign: 'middle'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            {/* Дублирующие наборы для непрерывной анимации */}
            <div 
              style={{
                alignItems: 'center',
                borderColor: 'rgb(255, 255, 255)',
                color: 'rgb(255, 255, 255)',
                display: 'flex',
                flexShrink: 0,
                gap: '24px',
                justifyContent: 'center',
                outlineColor: 'rgb(255, 255, 255)',
                textAlign: 'center',
                textDecorationColor: 'rgb(255, 255, 255)',
                textEmphasisColor: 'rgb(255, 255, 255)',
                transformStyle: 'preserve-3d',
                willChange: 'transform',
                transform: 'matrix(1, 0, 0, 1, -210.994, 0)',
                animation: 'scroll-left 20s linear infinite'
              }}
            >
              {[...Array(6)].map((_, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                  <div 
                    style={{
                      borderColor: 'rgb(255, 255, 255)',
                      color: 'rgb(255, 255, 255)',
                      outlineColor: 'rgb(255, 255, 255)',
                      textAlign: 'center',
                      textDecorationColor: 'rgb(255, 255, 255)',
                      textEmphasisColor: 'rgb(255, 255, 255)'
                    }}
                  >
                    Subscribe and save 15%
                  </div>
                  <div 
                    style={{
                      alignItems: 'center',
                      borderColor: 'rgb(255, 255, 255)',
                      color: 'rgb(255, 255, 255)',
                      display: 'flex',
                      height: '16px',
                      justifyContent: 'center',
                      marginTop: '-2px',
                      outlineColor: 'rgb(255, 255, 255)',
                      textAlign: 'center',
                      textDecorationColor: 'rgb(255, 255, 255)',
                      textEmphasisColor: 'rgb(255, 255, 255)',
                      width: '16px'
                    }}
                  >
                    <img 
                      loading="eager" 
                      alt="Star Icon - Gummie Webflow Template" 
                      src="https://cdn.prod.website-files.com/67a213c5f2009abc920ea5d1/67a39dbde14c1564f7e403a4_star-icon-gummie-x-webflow-template.svg" 
                      style={{
                        borderColor: 'rgb(255, 255, 255)',
                        color: 'rgb(255, 255, 255)',
                        maxWidth: '100%',
                        outlineColor: 'rgb(255, 255, 255)',
                        overflowClipMargin: 'content-box',
                        overflowX: 'clip',
                        overflowY: 'clip',
                        textAlign: 'center',
                        textDecorationColor: 'rgb(255, 255, 255)',
                        textEmphasisColor: 'rgb(255, 255, 255)',
                        verticalAlign: 'middle'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes scroll-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </div>
  );
}
