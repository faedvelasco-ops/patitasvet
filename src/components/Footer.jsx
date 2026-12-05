import { academicInfo } from '../data/team'

export default function Footer() {
  const { team, members, subject, professor, school, calendar } = academicInfo
  return (
    <footer className="footer">
      <div>
        <strong>{team}</strong>
        <p>Integrantes: {members.join(', ')}</p>
      </div>
      <div>
        <p>{subject}</p>
        <p>Profesor: {professor}</p>
        <p>{school} · Calendario {calendar}</p>
      </div>
      <p className="footer-note">Proyecto académico. Los datos de mascotas y dueños son de ejemplo.</p>
    </footer>
  )
}
