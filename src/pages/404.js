import React from "react"
import Layout from "../templates/Layout"
import Container from "../components/Container"
import { withLoginStateContext } from "../contexes/LoginStateContext"
import Helmet from "react-helmet"

const NotFoundPage = () => (
  <Layout>
    <Container>
      <Helmet title="404" />
      <h1>Sahifa topilmadi</h1>
      <p>Siz mavjud bo'lmagan manzilga kirdingiz.</p>
    </Container>
  </Layout>
)

export default withLoginStateContext(NotFoundPage)
