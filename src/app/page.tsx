import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, TrendingDown, Activity, BarChart3, Wallet, AlertCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0b0d]">
      {/* Top Navigation */}
      <nav className="border-b border-zinc-800 bg-[#0d0e10]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                  <Activity className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
                  CryptoFlow
                </span>
              </Link>
              <div className="hidden md:flex items-center gap-6 text-sm">
                <Link href="/dashboard" className="text-zinc-400 hover:text-white transition">
                  Dashboard
                </Link>
                <Link href="/markets" className="text-zinc-400 hover:text-white transition">
                  Markets
                </Link>
                <Link href="/etf-tracker" className="text-zinc-400 hover:text-white transition">
                  ETF Tracker
                </Link>
                <Link href="/analytics" className="text-zinc-400 hover:text-white transition">
                  Analytics
                </Link>
                <Link href="/on-chain" className="text-zinc-400 hover:text-white transition">
                  On-Chain
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-zinc-400 hover:text-white">
                Sign In
              </Button>
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                Start Free Trial
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Price Ticker */}
      <div className="border-b border-zinc-800 bg-[#0d0e10] overflow-hidden">
        <div className="container mx-auto px-6 py-3">
          <div className="flex items-center gap-8 overflow-x-auto scrollbar-hide">
            {[
              { name: "BTC", price: "$92,284", change: "+2.51%", positive: true },
              { name: "ETH", price: "$3,456", change: "-0.65%", positive: false },
              { name: "BNB", price: "$612", change: "+1.23%", positive: true },
              { name: "SOL", price: "$198", change: "+5.67%", positive: true },
              { name: "XRP", price: "$2.34", change: "-2.14%", positive: false },
              { name: "ADA", price: "$0.92", change: "+3.45%", positive: true },
            ].map((coin) => (
              <div key={coin.name} className="flex items-center gap-3 whitespace-nowrap">
                <span className="text-zinc-400 font-medium">{coin.name}/USD</span>
                <span className="text-white font-semibold">{coin.price}</span>
                <span
                  className={`flex items-center gap-1 text-sm ${
                    coin.positive ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {coin.positive ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {coin.change}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white via-zinc-100 to-zinc-300 bg-clip-text text-transparent">
            Professional Crypto Analytics Platform
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Monitor crypto markets, on-chain flows, ETF activity, whale transactions, and get actionable insights in real-time
          </p>
        </div>

        {/* Market Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800 hover:border-zinc-700 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-400">Total Market Cap</CardTitle>
              <BarChart3 className="h-4 w-4 text-emerald-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">$3.25T</div>
              <p className="text-xs text-emerald-400 flex items-center gap-1 mt-1">
                <TrendingUp className="h-3 w-3" />
                +5.2% (24h)
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800 hover:border-zinc-700 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-400">24h Volume</CardTitle>
              <Activity className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">$124.5B</div>
              <p className="text-xs text-red-400 flex items-center gap-1 mt-1">
                <TrendingDown className="h-3 w-3" />
                -2.8% (24h)
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800 hover:border-zinc-700 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-400">BTC Dominance</CardTitle>
              <div className="h-4 w-4 rounded-full bg-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">56.82%</div>
              <p className="text-xs text-emerald-400 flex items-center gap-1 mt-1">
                <TrendingUp className="h-3 w-3" />
                +0.3% (24h)
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800 hover:border-zinc-700 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-400">Fear & Greed</CardTitle>
              <AlertCircle className="h-4 w-4 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">26/100</div>
              <Badge variant="outline" className="mt-1 text-yellow-400 border-yellow-400">
                Fear
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-zinc-900 border border-zinc-800">
            <TabsTrigger value="overview">Market Overview</TabsTrigger>
            <TabsTrigger value="etf">ETF Flows</TabsTrigger>
            <TabsTrigger value="onchain">On-Chain Data</TabsTrigger>
            <TabsTrigger value="whales">Whale Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Gainers */}
              <Card className="bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-emerald-400" />
                    Top Gainers (24h)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Solana", symbol: "SOL", price: "$198.45", change: "+12.34%" },
                      { name: "Cardano", symbol: "ADA", price: "$0.92", change: "+8.76%" },
                      { name: "Avalanche", symbol: "AVAX", price: "$42.13", change: "+7.89%" },
                    ].map((coin) => (
                      <div key={coin.symbol} className="flex items-center justify-between hover:bg-zinc-800/50 p-3 rounded-lg transition-colors cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-sm">
                            {coin.symbol[0]}
                          </div>
                          <div>
                            <div className="text-white font-medium">{coin.name}</div>
                            <div className="text-sm text-zinc-400">{coin.symbol}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-white font-semibold">{coin.price}</div>
                          <div className="text-sm text-emerald-400 font-medium">{coin.change}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Losers */}
              <Card className="bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-red-400" />
                    Top Losers (24h)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Polygon", symbol: "MATIC", price: "$0.78", change: "-5.23%" },
                      { name: "Chainlink", symbol: "LINK", price: "$14.32", change: "-4.56%" },
                      { name: "Polkadot", symbol: "DOT", price: "$6.89", change: "-3.21%" },
                    ].map((coin) => (
                      <div key={coin.symbol} className="flex items-center justify-between hover:bg-zinc-800/50 p-3 rounded-lg transition-colors cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center text-white font-bold text-sm">
                            {coin.symbol[0]}
                          </div>
                          <div>
                            <div className="text-white font-medium">{coin.name}</div>
                            <div className="text-sm text-zinc-400">{coin.symbol}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-white font-semibold">{coin.price}</div>
                          <div className="text-sm text-red-400 font-medium">{coin.change}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="etf">
            <Card className="bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800">
              <CardHeader>
                <CardTitle className="text-white">Bitcoin ETF Flow Tracker</CardTitle>
                <p className="text-sm text-zinc-400">Daily inflows and outflows across major Bitcoin spot ETFs</p>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-zinc-800">
                        <th className="text-left py-3 px-4 text-zinc-400 font-medium text-sm">Date</th>
                        <th className="text-right py-3 px-4 text-zinc-400 font-medium text-sm">IBIT</th>
                        <th className="text-right py-3 px-4 text-zinc-400 font-medium text-sm">FBTC</th>
                        <th className="text-right py-3 px-4 text-zinc-400 font-medium text-sm">ARKB</th>
                        <th className="text-right py-3 px-4 text-zinc-400 font-medium text-sm">Total Flow</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { date: "Dec 09", ibit: "+$138.07M", fbtc: "+$203.86M", arkb: "+$5.42M", total: "+$156.19M", positive: true },
                        { date: "Dec 08", ibit: "+$29.54M", fbtc: "-$40.41M", arkb: "-$45.13M", total: "-$61.95M", positive: false },
                        { date: "Dec 05", ibit: "-$32.72M", fbtc: "+$27.49M", arkb: "+$43.09M", total: "+$55.18M", positive: true },
                      ].map((row, i) => (
                        <tr key={i} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors">
                          <td className="py-3 px-4 text-white">{row.date}</td>
                          <td className={`text-right py-3 px-4 font-medium ${row.ibit.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>{row.ibit}</td>
                          <td className={`text-right py-3 px-4 font-medium ${row.fbtc.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>{row.fbtc}</td>
                          <td className={`text-right py-3 px-4 font-medium ${row.arkb.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>{row.arkb}</td>
                          <td className={`text-right py-3 px-4 font-bold ${row.positive ? 'text-emerald-400' : 'text-red-400'}`}>{row.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 p-4 bg-zinc-800/30 rounded-lg border border-zinc-800">
                  <p className="text-sm text-zinc-400">
                    <span className="text-white font-semibold">Analysis:</span> Bitcoin ETF flows show correlation with price movements. Track institutional money flow in real-time.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="onchain">
            <Card className="bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800">
              <CardHeader>
                <CardTitle className="text-white">On-Chain Analytics</CardTitle>
                <p className="text-sm text-zinc-400">Real-time blockchain metrics and network activity</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {[
                    { label: "Active Addresses (24h)", value: "1.2M", change: "+8.5%", positive: true },
                    { label: "Transaction Volume", value: "$45.2B", change: "-2.1%", positive: false },
                    { label: "Gas Price (Gwei)", value: "12", change: "-15.3%", positive: true },
                  ].map((metric, i) => (
                    <div key={i} className="p-4 bg-zinc-800/30 rounded-lg border border-zinc-800">
                      <div className="text-sm text-zinc-400 mb-1">{metric.label}</div>
                      <div className="text-2xl font-bold text-white mb-1">{metric.value}</div>
                      <div className={`text-sm ${metric.positive ? 'text-emerald-400' : 'text-red-400'}`}>
                        {metric.change} (24h)
                      </div>
                    </div>
                  ))}
                </div>
                <div className="text-center py-8 text-zinc-500 border border-dashed border-zinc-800 rounded-lg">
                  Advanced on-chain charts and analytics coming soon
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="whales">
            <Card className="bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-emerald-400" />
                  Whale Transaction Monitor
                </CardTitle>
                <p className="text-sm text-zinc-400">Track large cryptocurrency movements (&gt;$1M)</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { amount: "$12.5M", asset: "BTC", from: "Binance", to: "Unknown Wallet", time: "2 min ago" },
                    { amount: "$8.2M", asset: "ETH", from: "Whale Wallet", to: "Coinbase", time: "15 min ago" },
                    { amount: "$5.1M", asset: "USDT", from: "Kraken", to: "DeFi Protocol", time: "1 hour ago" },
                  ].map((tx, i) => (
                    <div key={i} className="p-4 bg-zinc-800/30 rounded-lg border border-zinc-800 hover:border-zinc-700 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Badge className="bg-emerald-600 text-white">{tx.asset}</Badge>
                          <span className="text-white font-bold">{tx.amount}</span>
                        </div>
                        <span className="text-sm text-zinc-400">{tx.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-zinc-400">
                        <span>{tx.from}</span>
                        <ArrowUpRight className="h-4 w-4" />
                        <span>{tx.to}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Call to Action */}
        <div className="mt-12 text-center p-8 rounded-2xl bg-gradient-to-br from-emerald-900/20 to-emerald-950/20 border border-emerald-800/30">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to Get Started?</h2>
          <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
            Join thousands of traders and analysts using CryptoFlow for professional-grade crypto market intelligence
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3">
              Start 7-Day Free Trial
            </Button>
            <Button variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800 px-6 py-3">
              View Pricing
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-[#0d0e10] mt-16">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                  <Activity className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">CryptoFlow</span>
              </div>
              <p className="text-sm text-zinc-400">
                Professional crypto analytics platform for traders and analysts
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><Link href="/features" className="hover:text-white transition">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition">Pricing</Link></li>
                <li><Link href="/api" className="hover:text-white transition">API</Link></li>
                <li><Link href="/docs" className="hover:text-white transition">Documentation</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><Link href="/about" className="hover:text-white transition">About</Link></li>
                <li><Link href="/blog" className="hover:text-white transition">Blog</Link></li>
                <li><Link href="/careers" className="hover:text-white transition">Careers</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition">Terms of Service</Link></li>
                <li><Link href="/security" className="hover:text-white transition">Security</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-zinc-800 text-center text-sm text-zinc-400">
            © 2025 CryptoFlow. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
