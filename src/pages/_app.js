import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import React, { Component } from 'react'
import '../components/Layout'
import { SWRConfig } from 'swr';
import Layout from '../components/Layout';

export default function App({ Component, pageProps }) {
    return (
      <>
      <SWRConfig value={{
        fetcher:
        async url => {
        const res = await fetch(url)
        
        if (!res.ok) {
          const error = new Error('An error occurred while fetching the data.')
          // Attach extra info to the error object.
          error.info = await res.json()
          error.status = res.status
          throw error
        }
          return res.json()
        }
      }}>
          <Layout>
              <Component {...pageProps}/>
          </Layout>
      </SWRConfig>
      </>
    )
  }
  