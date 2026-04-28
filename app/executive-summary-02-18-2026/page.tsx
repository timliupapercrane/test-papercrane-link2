'use client'

import { Card } from '@/components/ui/card'
import ChatDemo from './ChatDemo'

export default function InvestorDeck() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Section 1: Header */}
      <section className="min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10 pointer-events-none" />
        <div className="relative z-10 text-center flex flex-col items-center w-full max-w-full">
          {/* Logo SVG */}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 167 30" fill="none" className="h-auto w-[80%] max-w-[500px] sm:max-w-[600px] md:max-w-[700px] mb-6 sm:mb-8">
            <path fill="#E71D73" d="M.175 2.13a.524.524 0 0 1 .67.044L18.747 21.07l-.777.626L3.177 6.06l11.424 19.328 13.173-10.495.648.755-13.648 10.863a.514.514 0 0 1-.39.108.537.537 0 0 1-.345-.238L.068 2.757a.503.503 0 0 1 .13-.648l-.022.022Z"/>
            <path fill="#1F78BE" d="m20.518 22.97 4.621 4.881 13.864-19.09.843.562L25.593 28.93a.504.504 0 0 1-.367.216h-.043a.506.506 0 0 1-.368-.151l-5.096-5.377.777-.627.022-.021Z"/>
            <path fill="#1F78BE" d="M40.99 4.377s.238-.13.368-.109c.13 0 .259.087.324.195l6.478 8.141c.151.195.151.475 0 .648a.472.472 0 0 1-.626.086l-8.228-5.312.82-.648 5.378 3.477-4.276-5.377-10.797 8.595-.648-.756L40.99 4.398v-.021Z"/>
            <path fill="#F39200" d="m15.313 16.297.885.928 2.03-14.727S30.688 17.139 30.71 17.16l1.253-.044L18.27 1.03a.473.473 0 0 0-.518-.15.485.485 0 0 0-.345.41l-2.074 15.03-.021-.022Z"/>
            <path fill="#fff" d="M53.216 22.475a.634.634 0 0 1-.475-.195.635.635 0 0 1-.194-.475v-8.314c.021-1.144.302-2.16.842-3.066a5.968 5.968 0 0 1 2.16-2.117c.907-.518 1.943-.777 3.066-.777 1.123 0 2.203.26 3.131.799a5.872 5.872 0 0 1 2.181 2.181c.519.929.8 1.965.8 3.131 0 1.167-.26 2.181-.8 3.11a5.872 5.872 0 0 1-2.18 2.181c-.93.518-1.966.8-3.132.8-1.037 0-1.987-.217-2.807-.67-.843-.454-1.49-1.058-1.944-1.814v4.578a.712.712 0 0 1-.173.475c-.108.13-.28.194-.475.194v-.021Zm5.42-3.995c.908 0 1.728-.216 2.44-.648a4.734 4.734 0 0 0 1.707-1.75c.41-.734.626-1.554.626-2.461a5.05 5.05 0 0 0-.626-2.484 4.735 4.735 0 0 0-1.706-1.749c-.713-.432-1.533-.648-2.44-.648s-1.706.216-2.44.648a4.576 4.576 0 0 0-1.707 1.75c-.41.733-.626 1.554-.626 2.483 0 .928.216 1.727.626 2.462.41.734.972 1.317 1.706 1.749a4.687 4.687 0 0 0 2.44.648ZM71.81 19.71c-1.167 0-2.203-.26-3.132-.8a5.873 5.873 0 0 1-2.18-2.18c-.54-.929-.8-1.944-.8-3.11s.26-2.203.8-3.131c.517-.929 1.252-1.641 2.18-2.181a6.308 6.308 0 0 1 3.132-.8c1.166 0 2.202.26 3.11.8.906.54 1.64 1.252 2.159 2.18.54.93.799 1.966.799 3.132l-.54.864c0 .993-.238 1.879-.734 2.656a5.408 5.408 0 0 1-1.966 1.857c-.82.454-1.77.691-2.828.691v.022Zm0-1.231c.906 0 1.727-.216 2.44-.648a4.907 4.907 0 0 0 1.706-1.749c.41-.734.626-1.555.626-2.462a5.05 5.05 0 0 0-.626-2.483 4.576 4.576 0 0 0-1.706-1.75c-.713-.431-1.534-.647-2.44-.647-.907 0-1.707.216-2.44.647a4.793 4.793 0 0 0-1.728 1.75c-.41.734-.626 1.554-.626 2.483s.215 1.728.626 2.462c.41.734.993 1.317 1.727 1.75a4.687 4.687 0 0 0 2.44.647Zm5.441 1.101a.684.684 0 0 1-.496-.194.635.635 0 0 1-.194-.475v-3.974l.41-1.295h.885v5.29a.712.712 0 0 1-.172.476.558.558 0 0 1-.454.194l.021-.022ZM80.167 22.475a.635.635 0 0 1-.475-.195.635.635 0 0 1-.194-.475v-8.314c.021-1.144.302-2.16.842-3.066a5.969 5.969 0 0 1 2.16-2.117c.906-.518 1.943-.777 3.066-.777 1.123 0 2.203.26 3.131.799a5.872 5.872 0 0 1 2.181 2.181c.519.929.8 1.965.8 3.131 0 1.167-.26 2.181-.8 3.11a5.871 5.871 0 0 1-2.18 2.181c-.93.518-1.966.8-3.132.8-1.037 0-1.987-.217-2.807-.67-.843-.454-1.49-1.058-1.944-1.814v4.578a.711.711 0 0 1-.173.475c-.108.13-.28.194-.475.194v-.021Zm5.42-3.995c.908 0 1.728-.216 2.44-.648a4.734 4.734 0 0 0 1.707-1.75c.41-.734.626-1.554.626-2.461a5.05 5.05 0 0 0-.626-2.484 4.735 4.735 0 0 0-1.706-1.749c-.713-.432-1.533-.648-2.44-.648s-1.706.216-2.44.648a4.575 4.575 0 0 0-1.707 1.75c-.41.733-.626 1.554-.626 2.483 0 .928.216 1.727.626 2.462.41.734.972 1.317 1.706 1.749a4.687 4.687 0 0 0 2.44.648ZM98.566 19.687c-1.144 0-2.16-.259-3.066-.777a5.535 5.535 0 0 1-2.095-2.138c-.518-.907-.756-1.965-.756-3.131 0-1.166.238-2.246.713-3.153a5.421 5.421 0 0 1 1.987-2.138c.842-.518 1.814-.777 2.893-.777 1.08 0 2.03.259 2.851.755.821.497 1.468 1.188 1.944 2.074.475.885.691 1.878.691 3.044a.619.619 0 0 1-.173.454.619.619 0 0 1-.454.173h-9.566V12.95h9.912l-.95.713c.021-.95-.13-1.771-.476-2.506a3.957 3.957 0 0 0-1.49-1.706c-.647-.41-1.403-.626-2.267-.626-.864 0-1.555.216-2.203.626-.648.41-1.144.972-1.533 1.706-.367.735-.561 1.555-.561 2.527 0 .972.194 1.77.583 2.505a4.164 4.164 0 0 0 1.64 1.706c.692.41 1.49.626 2.398.626.561 0 1.144-.086 1.706-.302.561-.194 1.015-.454 1.36-.777a.73.73 0 0 1 .432-.195c.173 0 .303.043.432.151.151.13.238.281.259.432a.558.558 0 0 1-.216.432c-.453.41-1.079.778-1.814 1.037-.734.259-1.468.41-2.137.41l-.044-.022ZM105.562 19.579a.636.636 0 0 1-.475-.195.637.637 0 0 1-.194-.475V8.306c0-.194.065-.367.194-.475a.713.713 0 0 1 .475-.173c.194 0 .367.065.475.173.108.108.173.28.173.475V18.91a.712.712 0 0 1-.173.476c-.108.129-.281.194-.475.194Zm-.216-7.278c.087-.928.346-1.749.756-2.462a4.847 4.847 0 0 1 1.62-1.684c.669-.41 1.403-.605 2.224-.605.54 0 .972.065 1.274.195.302.13.41.367.346.69-.044.217-.152.346-.303.39-.151.043-.345.043-.583 0-.216-.044-.475-.044-.756-.044-.734 0-1.382.151-1.943.454-.562.302-1.015.712-1.317 1.252-.324.54-.476 1.145-.476 1.814h-.863.021ZM116.986 19.665c-1.144 0-2.181-.26-3.088-.8a5.856 5.856 0 0 1-2.138-2.159c-.518-.907-.777-1.943-.777-3.066 0-1.123.259-2.225.755-3.132a5.598 5.598 0 0 1 2.095-2.16c.886-.517 1.901-.777 3.045-.777.864 0 1.641.173 2.354.497.713.324 1.361.82 1.922 1.469.324.367.324.734.281.95-.065.302-.259.583-.583.799a1.022 1.022 0 0 1-.648.216c-.087 0-.151 0-.238-.022a1.58 1.58 0 0 1-.799-.453c-.626-.67-1.36-.972-2.289-.972-.648 0-1.209.151-1.706.432a3.301 3.301 0 0 0-1.144 1.23c-.281.519-.411 1.167-.411 1.901a3.9 3.9 0 0 0 .432 1.836c.281.518.67.95 1.188 1.252.497.303 1.08.454 1.749.454.454 0 .842-.044 1.166-.151.324-.108.626-.26.907-.497a1.54 1.54 0 0 1 .842-.367h.022c.367 0 .605.086.821.259.302.237.475.54.496.864.044.345-.086.647-.345.907-1.058.971-2.376 1.468-3.93 1.468l.021.022ZM123.766 19.58c-.41 0-.734-.108-.971-.346-.238-.237-.367-.561-.367-.993V9.02c0-.41.129-.756.367-.994.237-.237.561-.367.993-.367.432 0 .756.108.994.346.172.173.28.388.323.67a4.926 4.926 0 0 1 3.175-1.144c.864-.001 1.555.15 2.008.452.648.432.691.95.605 1.296a1.178 1.178 0 0 1-.324.605 1.159 1.159 0 0 1-.561.28h-.238c-.13 0-.238 0-.367-.043a6.897 6.897 0 0 0-1.274-.13c-.324 0-.648.022-.95.087-.627.13-1.145.389-1.512.756-.346.345-.518.799-.518 1.339v6.025c0 .41-.108.734-.346.971-.237.238-.561.368-.993.368l-.044.043ZM135.752 19.665c-1.058 0-2.03-.259-2.872-.799a5.64 5.64 0 0 1-1.987-2.16 6.562 6.562 0 0 1-.734-3.066c0-1.123.259-2.18.799-3.088a5.758 5.758 0 0 1 2.16-2.16 6.1 6.1 0 0 1 3.045-.798c1.101 0 2.138.259 3.045.799a5.859 5.859 0 0 1 2.137 2.16c.519.906.799 1.943.799 3.087v4.6c0 .389-.129.713-.388.972s-.583.389-.972.389-.713-.13-.972-.39a1.305 1.305 0 0 1-.389-.95 5.505 5.505 0 0 1-.799.605c-.842.54-1.813.8-2.872.8Zm.411-9.61c-.627 0-1.188.152-1.706.454a3.439 3.439 0 0 0-1.21 1.274c-.302.54-.453 1.145-.453 1.836 0 .69.151 1.295.453 1.814.303.54.691.95 1.21 1.274a3.304 3.304 0 0 0 1.706.453c.626 0 1.209-.15 1.706-.453a3.22 3.22 0 0 0 1.187-1.274c.281-.54.432-1.145.432-1.814 0-.67-.151-1.296-.432-1.836-.28-.54-.691-.95-1.187-1.274a3.253 3.253 0 0 0-1.706-.453ZM153.266 19.6c-.389 0-.713-.13-.972-.389a1.319 1.319 0 0 1-.389-.972v-5.075c0-.712-.129-1.317-.389-1.77a2.36 2.36 0 0 0-1.036-.972 3.548 3.548 0 0 0-1.533-.324c-.519 0-1.015.108-1.426.324-.41.216-.755.497-.993.842-.238.346-.346.713-.346 1.166v5.81c0 .388-.129.712-.388.971-.259.26-.583.389-.994.389-.388 0-.712-.13-.971-.389a1.315 1.315 0 0 1-.389-.972v-9.2c0-.41.129-.733.389-.992.259-.26.583-.368.971-.368.389 0 .735.13.994.39.151.15.259.345.324.56.194-.15.41-.28.648-.41.777-.432 1.641-.648 2.613-.648.971 0 1.9.216 2.699.648a4.73 4.73 0 0 1 1.9 1.9c.454.821.691 1.858.691 3.046v5.074c0 .39-.129.713-.388.972-.26.26-.584.389-.972.389h-.043ZM161.839 19.665c-1.187 0-2.267-.259-3.196-.777-.928-.518-1.684-1.23-2.202-2.138-.519-.907-.799-1.944-.799-3.11s.259-2.224.756-3.13a5.532 5.532 0 0 1 2.094-2.139c.886-.518 1.9-.777 3.045-.777s2.116.259 2.937.756c.821.496 1.447 1.209 1.879 2.094.432.864.648 1.88.648 3.024 0 .345-.13.647-.367.885-.238.238-.54.345-.908.345h-7.45c.087.303.195.562.346.821.324.54.756.972 1.295 1.296.54.324 1.21.475 1.922.475a3.5 3.5 0 0 0 1.21-.216c.41-.151.756-.324.993-.497.259-.194.54-.28.842-.302.346 0 .605.108.842.28.303.26.454.562.476.908 0 .259-.044.604-.454.907-.475.388-1.101.712-1.835.95-.713.238-1.426.367-2.095.367l.021-.022Zm2.549-7.277a3.726 3.726 0 0 0-.281-.82c-.238-.497-.562-.886-.993-1.167-.432-.28-.951-.432-1.577-.432-.713 0-1.339.151-1.836.475a2.963 2.963 0 0 0-1.144 1.274 3.943 3.943 0 0 0-.238.648h6.112l-.043.022Z"/>
          </svg>
          <p className="text-sm sm:text-base text-gray-500 font-medium tracking-wide mb-2">
            Executive Summary · Feb 18, 2026
          </p>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-400 font-light">
            Custom dashboards in seconds
          </p>
        </div>
      </section>

      {/* Section 2: The Problem */}
      <section className="min-h-screen flex flex-col justify-center px-4 sm:px-6 py-16 sm:py-24 max-w-5xl mx-auto">
        <p className="text-red-400 text-sm font-medium tracking-widest uppercase mb-4">The Problem</p>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-semibold mb-6">
          Dashboards take many people, many weeks to build.
        </h2>
      </section>

      {/* Section 3: Insight */}
      <section className="min-h-screen flex flex-col justify-center px-4 sm:px-6 py-16 sm:py-24 max-w-6xl mx-auto">
        <p className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-4">The Insight</p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight mb-8 sm:mb-12 max-w-3xl">
          AI can build dashboards in seconds.
        </h2>

        {/* Before/After Comparison */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-8 mb-10 sm:mb-16">
          {/* Before */}
          <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5 sm:p-8">
            <p className="text-red-400/80 text-sm font-medium uppercase tracking-wider mb-6">The Old Way</p>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-start gap-3">
                <span className="text-gray-600">Week 1</span>
                <span>Stakeholder alignment meetings</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gray-600">Week 2</span>
                <span>Data engineer writes SQL</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gray-600">Week 3</span>
                <span>Analyst formats in spreadsheet</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gray-600">Week 4</span>
                <span>Designer polishes for exec review</span>
              </div>
            </div>
          </div>

          {/* After */}
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-xl p-5 sm:p-8">
            <p className="text-cyan-400 text-sm font-medium uppercase tracking-wider mb-6">The New Way</p>
            <p className="text-gray-300 mb-4">Describe the analysis. Get the dashboard. Done.</p>
            <p className="text-gray-500 text-sm">30 seconds.</p>
          </div>
        </div>

        {/* Interactive Chat Demo */}
        <ChatDemo />
      </section>

      {/* Section 3: Market */}
      <section className="min-h-screen flex flex-col justify-center px-4 sm:px-6 py-16 sm:py-24 max-w-5xl mx-auto">
        <p className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-4">The Market</p>

        <div className="space-y-8 sm:space-y-12">
          <div>
            <p className="text-2xl sm:text-4xl md:text-5xl font-light text-gray-300 mb-2">
              Tableau: <span className="text-white font-semibold">$15.7B</span>
            </p>
            <p className="text-2xl sm:text-4xl md:text-5xl font-light text-gray-300 mb-2">
              Looker: <span className="text-white font-semibold">$2.6B</span>
            </p>
            <p className="text-lg sm:text-2xl md:text-3xl font-light text-gray-500">
              ThoughtSpot: <span className="text-gray-300 font-medium">$4.2B</span>
              <span className="mx-2 sm:mx-4">·</span>
              Sigma: <span className="text-gray-300 font-medium">$1B+</span>
            </p>
          </div>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-400 max-w-3xl leading-relaxed">
            Power BI, Metabase, Looker, Tableau, ThoughtSpot, Sigma — all built around drag-and-drop as the core interaction model.
          </p>

          <div className="border-l-2 border-cyan-500/50 pl-4 sm:pl-6">
            <p className="text-xl sm:text-2xl md:text-3xl text-white font-medium leading-snug max-w-2xl">
              In the future all dashboards will be built with AI because it's so much faster and easier.
            </p>
            <p className="text-base sm:text-xl text-gray-500 mt-4">
              It's not a question of if. It's a question of who.
            </p>
          </div>

          <p className="text-base sm:text-lg text-gray-500 max-w-2xl">
            Incumbents can't just bolt AI onto drag-and-drop architecture. AI-native BI is a ground-up rebuild, not a feature add.
          </p>
        </div>
      </section>

      {/* Section 4: Signal */}
      <section className="min-h-screen flex flex-col justify-center px-4 sm:px-6 py-16 sm:py-24 max-w-6xl mx-auto">
        <p className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-4">Early Traction</p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4 max-w-2xl">
          The use cases are broad (I don't like this).
        </h2>
        <p className="text-gray-500 mb-10 sm:mb-16">Active conversations in the last 30 days.</p>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          <Card className="bg-gray-900/50 border-gray-800 p-5 sm:p-8 hover:border-gray-700 transition-colors">
            <div className="text-cyan-400/60 text-xs font-medium uppercase tracking-wider mb-3">Traditional Enterprise</div>
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Fortune 50 Company</h3>
            <p className="text-gray-500 text-sm sm:text-base">First meeting last week. VP had told the team to look for this exact type of product days earlier.</p>
          </Card>

          <Card className="bg-gray-900/50 border-gray-800 p-5 sm:p-8 hover:border-gray-700 transition-colors">
            <div className="text-blue-400/60 text-xs font-medium uppercase tracking-wider mb-3">Dashboards as Revenue</div>
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">$150M Revenue Fintech</h3>
            <p className="text-gray-500 text-sm sm:text-base">In POC. They build ~1 dashboard/month to upsell clients. Now they can scale to 100/week.</p>
          </Card>

          <Card className="bg-gray-900/50 border-gray-800 p-5 sm:p-8 hover:border-gray-700 transition-colors">
            <div className="text-purple-400/60 text-xs font-medium uppercase tracking-wider mb-3">Looker Replacement</div>
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Mid-size Retail Company</h3>
            <p className="text-gray-500 text-sm sm:text-base">Just went through the buying process to replace Looker with Omni weeks ago. Said this looks better.</p>
          </Card>

          <Card className="bg-gray-900/50 border-gray-800 p-5 sm:p-8 hover:border-gray-700 transition-colors">
            <div className="text-orange-400/60 text-xs font-medium uppercase tracking-wider mb-3">Product Analytics</div>
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Baseball Pitch Velocity App</h3>
            <p className="text-gray-500 text-sm sm:text-base">Papercrane is a drop in replacement for MixPanel which took months to onboard and still isn't done</p>
          </Card>
        </div>
      </section>

      {/* Section 5: Where We Are Today */}
      <section className="min-h-screen flex flex-col justify-center px-4 sm:px-6 py-16 sm:py-24 max-w-6xl mx-auto">
        <p className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-4">Where We Are Today</p>
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-semibold mb-6">
          We're doing GTM trying to determine one question:
        </h2>
        <p className="text-xl sm:text-2xl md:text-3xl text-white font-semibold mb-6">
          What's the fastest way to win?
        </p>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-8 mb-10 sm:mb-16">
          {/* Bottoms Up */}
          <div className="bg-gradient-to-br from-cyan-500/5 to-transparent border border-gray-800 rounded-xl p-5 sm:p-8">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-4 sm:mb-6">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4 sm:mb-6">Bottoms Up</h3>

            <div className="mb-4">
              <p className="text-green-400/80 text-xs font-medium uppercase tracking-wider mb-2">Pros</p>
              <ul className="text-gray-400 text-sm space-y-1">
                <li>• Easier to reach</li>
                <li>• Faster deal cycles</li>
              </ul>
            </div>

            <div>
              <p className="text-red-400/80 text-xs font-medium uppercase tracking-wider mb-2">Cons</p>
              <ul className="text-gray-500 text-sm space-y-1">
                <li>• They don't know the pain of building dashboards</li>
                <li>• Will need to educate — they've never had the resources to do this before</li>
              </ul>
            </div>
          </div>

          {/* Top Down */}
          <div className="bg-gradient-to-br from-blue-500/5 to-transparent border border-gray-800 rounded-xl p-5 sm:p-8">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4 sm:mb-6">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4 sm:mb-6">Top Down</h3>

            <div className="mb-4">
              <p className="text-green-400/80 text-xs font-medium uppercase tracking-wider mb-2">Pros</p>
              <ul className="text-gray-400 text-sm space-y-1">
                <li>• They know the pain of building dashboards</li>
                <li>• ROI is clearer — tying AI capability to an existing process</li>
              </ul>
            </div>

            <div>
              <p className="text-red-400/80 text-xs font-medium uppercase tracking-wider mb-2">Cons</p>
              <ul className="text-gray-500 text-sm space-y-1">
                <li>• Long sales cycles</li>
              </ul>
            </div>
          </div>
        </div>

      </section>

      {/* Footer */}
      <footer className="px-4 sm:px-6 py-16 sm:py-24 text-center border-t border-gray-800/50">
        <p className="text-gray-600 text-sm">
          PapercraneAI · 2026
        </p>
      </footer>
    </div>
  )
}
