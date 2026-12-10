import Layout from '../components/Layout'
import BaseballCard from '../components/BaseballCard'

const cvUrl =
  'https://cwrxiqywmskvzfhcffhl.supabase.co/storage/v1/object/public/Portfolio%20files/David%20Lepou%20CV.pdf'

export default function About() {
  return (
    <Layout
      title="About Me & My Why"
      subtitle="From serving in the Royal New Zealand Navy to building software for people. Everything I do is anchored in whānau"
    >
      <div className="space-y-10 animate-fade-up">
        {/* Who I Am & My Why Card */}
        <section
          style={{
            backgroundColor: 'rgba(4, 34, 28, 0.88)',
            border: '1.5px solid rgba(126, 245, 208, 0.45)',
            borderRadius: '1.5rem',
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.4)',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              fontWeight: 700,
              color: '#fdf8e7',
              textShadow: '0 2px 10px rgba(4, 127, 92, 0.85)',
              marginBottom: '1rem',
            }}
          >
            Ko Wai Au · Who I Am
          </h2>

          <div
            style={{
              fontFamily: "'Lora', Georgia, serif",
              fontSize: '1.15rem',
              lineHeight: 1.85,
              color: '#ecfdf8',
              maxWidth: '66ch',
              margin: '0 auto',
            }}
            className="space-y-4"
          >
            <p>
              Talofa lava and Kia ora! I’m{' '}
              <strong style={{ color: '#7ef5d0' }}>Dave Lepou</strong>, a{' '}
              <strong style={{ color: '#7ef5d0' }}>
                full-stack web developer
              </strong>{' '}
              originally from{' '}
              <strong style={{ color: '#7ef5d0' }}>Wainuiomata</strong> and now
              calling{' '}
              <strong style={{ color: '#7ef5d0' }}>Plimmerton, Porirua</strong>{' '}
              home. I’m also a{' '}
              <strong style={{ color: '#7ef5d0' }}>
                Royal New Zealand Navy reservist
              </strong>
              , after <strong style={{ color: '#7ef5d0' }}>13 years</strong> of
              leading teams and coaching people in the Navy.
            </p>

            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 700,
                color: '#fdf8e7',
                textShadow: '0 2px 10px rgba(4, 127, 92, 0.85)',
                marginBottom: '1rem',
              }}
            >
              What I Bring
            </h2>

            <p>
              The Navy taught me to lead, coach, communicate clearly and stay
              calm under pressure. Those habits shape how I build. I&apos;m more
              intentional about listening to the people I&apos;m building for,
              working as part of a team and solving problems step by step.
              I&apos;m passionate about creating apps that make life easier for
              our people.
            </p>

            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 700,
                color: '#fdf8e7',
                textShadow: '0 2px 10px rgba(4, 127, 92, 0.85)',
                marginBottom: '1rem',
              }}
            >
              My Why
            </h2>

            <p>
              More than anything,{' '}
              <strong style={{ color: '#7ef5d0' }}>
                my whānau is my &quot;Why&quot;
              </strong>
              . Every project I take on is driven by my desire to build
              stability and a bright future for my kids and to show them
              firsthand that it&apos;s never too late to chase a bold new dream.
            </p>
          </div>
        </section>

        {/* The Full Detour · Experience & CV Card */}
        <section
          style={{
            backgroundColor: 'rgba(4, 34, 28, 0.88)',
            border: '1.5px solid rgba(126, 245, 208, 0.45)',
            borderRadius: '1.5rem',
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.4)',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              fontWeight: 700,
              color: '#fdf8e7',
              textShadow: '0 2px 10px rgba(4, 127, 92, 0.85)',
              marginBottom: '1rem',
            }}
          >
            The Full Detour · Experience &amp; CV
          </h2>

          <p
            style={{
              fontFamily: "'Lora', Georgia, serif",
              fontSize: '1.15rem',
              lineHeight: 1.85,
              color: '#ecfdf8',
              maxWidth: '66ch',
              margin: '0 auto 1.5rem',
            }}
          >
            Want a closer look at my technical toolkit, personal and Dev Academy
            Aotearoa projects and leadership background? You can download or
            view my CV below. I&apos;m actively looking for junior or
            entry-level full-stack and web development opportunities in{' '}
            <strong style={{ color: '#7ef5d0' }}>Wellington</strong> or{' '}
            <strong style={{ color: '#7ef5d0' }}>remote across Aotearoa</strong>
            .
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.85rem',
            }}
          >
            <a
              href={`${cvUrl}?download=David-Lepou-CV.pdf`}
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.65rem 1.4rem',
                borderRadius: '999px',
                fontSize: '0.95rem',
                fontWeight: 800,
                backgroundColor: '#5debc0',
                color: '#022c22',
                textDecoration: 'none',
                boxShadow: '0 6px 18px rgba(93, 235, 192, 0.35)',
              }}
            >
              Download CV (PDF) ↓
            </a>

            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.65rem 1.4rem',
                borderRadius: '999px',
                fontSize: '0.95rem',
                fontWeight: 700,
                backgroundColor: 'rgba(15, 23, 42, 0.85)',
                color: '#7ef5d0',
                border: '1.5px solid #5debc0',
                textDecoration: 'none',
              }}
            >
              View CV in Browser ↗
            </a>
          </div>
        </section>

        {/* Whānau Baseball Cards Directly Over the Background Image */}
        <section
          style={{
            padding: '1rem 0 1.5rem',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(1.65rem, 3.2vw, 2.2rem)',
              fontWeight: 700,
              color: '#fdf8e7',
              textShadow: '0 3px 0 #047f5c, 0 6px 16px rgba(2, 6, 23, 0.9)',
              marginBottom: '0.45rem',
            }}
          >
            Meet My Fānau · My Why
          </h2>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '1.05rem',
              fontWeight: 600,
              color: '#f2fffb',
              textShadow: '0 2px 10px rgba(2, 6, 23, 0.9)',
              marginBottom: '2.5rem',
            }}
          >
            Click any card to flip it over and check out their stats!
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '3.25rem',
            }}
          >
            {/* Oriwa's Card */}
            <BaseballCard
              cardNumber="#002"
              badge="PRINCESS"
              name="Oriwa"
              subtitle="Adventurous First-Year"
              image="./images/oriwa-card.jpg"
              ageLabel="5 YRS"
              accentColor="#5debc0"
              stats={[
                { label: 'DOB', value: '12/02/2021' },
                { label: 'Age', value: '5 years old' },
                { label: 'Nickname', value: 'Oriz' },
                { label: 'Hometown', value: 'Plimmerton, Porirua' },
                { label: 'Kura', value: 'Te Kura Kaupapa o Porirua (Year 1)' },
                {
                  label: 'Superpower',
                  value:
                    'Fearless explorer who loves being adventurous every day!',
                },
              ]}
            />

            {/* Maioha-Mataio's Card */}
            <BaseballCard
              cardNumber="#003"
              badge="MAH-MAN"
              name="Maioha-Mataio"
              subtitle="Little Brother · Big Energy"
              image="./images/maioha-mataio.jpg"
              ageLabel="3 YRS"
              accentColor="#f3d266"
              stats={[
                { label: 'DOB', value: '11/09/2023' },
                { label: 'Age', value: '3 years old' },
                { label: 'Hometown', value: 'Plimmerton, Porirua' },
                { label: 'Nickname', value: 'Tails' },
                { label: 'Aoga', value: 'Plimmerton Kindegarten' },
                { label: 'Role', value: 'Chief Sidekick & Joy Bringer' },
                {
                  label: 'Superpower',
                  value:
                    'Keeping Dad on his toes and bringing non-stop energy to the whānau!',
                },
              ]}
            />

            {/* Sakura's Card */}
            <BaseballCard
              cardNumber="#004"
              badge="MVP PUP"
              name="Sakura"
              subtitle="Whānau Guardian & Best Girl"
              image="./images/sakura.jpg"
              ageLabel="GOOD GIRL"
              accentColor="#fda4af"
              stats={[
                { label: 'Position', value: 'Loyal Companion' },
                { label: 'Hometown', value: 'Plimmerton, Porirua' },
                { label: 'Nickname', value: 'Darling' },
                {
                  label: 'Superpower',
                  value:
                    'Moral support during late-night coding sessions and family adventures!',
                },
              ]}
            />
          </div>
        </section>
      </div>
    </Layout>
  )
}
